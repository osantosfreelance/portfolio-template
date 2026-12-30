param(
    [string]$InstanceName = "osfree-demo",
    [string]$SSHUser = "ubuntu",
    [string]$KeyPath = "$env:USERPROFILE\.ssh\LightsailDefaultKey-ap-south-1.pem",
    [string]$Domain = "me.oscore-app.com",
    [string]$GaId,
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path $PSScriptRoot -Parent

function Write-Step($message) {
    Write-Host ""
    Write-Host "==> $message" -ForegroundColor Cyan
}

function Fail($message) {
    Write-Host "error: $message" -ForegroundColor Red
    exit 1
}

if (-not (Get-Command aws -ErrorAction SilentlyContinue)) {
    Fail "AWS CLI (aws) is required."
}
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Fail "Docker is required."
}
if (-not (Test-Path $KeyPath)) {
    Fail "SSH key not found: $KeyPath (use -KeyPath)"
}

Write-Step "Resolving Lightsail instance $InstanceName"
$instance = aws lightsail get-instance --instance-name $InstanceName --output json 2>$null
if (-not $instance) {
    Fail "Lightsail instance not found or AWS credentials are unavailable: $InstanceName"
}
$instanceData = $instance | ConvertFrom-Json
$Ip = $instanceData.instance.publicIpAddress
if (-not $Ip) {
    Fail "The instance has no public IP address."
}
Write-Host "Instance: $InstanceName ($Ip)"

Write-Step "Checking ports 80 and 443"
$portStates = aws lightsail get-instance-port-states --instance-name $InstanceName --output json | ConvertFrom-Json
foreach ($port in @(80, 443)) {
    $state = $portStates.portStates | Where-Object { $_.fromPort -eq $port } | Select-Object -First 1
    $isOpen = $false
    if ($state) {
        $stateValue = if ($state.state -is [string]) { $state.state } else { $state.state.state }
        $isOpen = ($stateValue -eq "open")
    }
    if ($isOpen) {
        Write-Host "port $port already open"
    } else {
        Write-Host "opening port $port"
        aws lightsail open-instance-public-ports --instance-name $InstanceName `
            --port-info "fromPort=$port,toPort=$port,protocol=tcp" | Out-Null
    }
}

if (-not $GaId) {
    $envLocal = Join-Path $RepoRoot ".env.local"
    if (Test-Path $envLocal) {
        $line = Get-Content $envLocal | Where-Object { $_ -match '^\s*NEXT_PUBLIC_GA_ID=' } | Select-Object -First 1
        if ($line) {
            $GaId = ($line -split '=', 2)[1].Trim().Trim('"').Trim("'")
        }
    }
}
if (-not $GaId) {
    Write-Warning "NEXT_PUBLIC_GA_ID is not set; Google Analytics will be disabled."
} elseif ($GaId -eq "G-XXXXXXXXXX") {
    Write-Warning "NEXT_PUBLIC_GA_ID is still the placeholder G-XXXXXXXXXX; analytics will not report real data."
}

Write-Step "Building osantos-portfolio:latest"
if (-not $SkipBuild) {
    docker build --platform linux/amd64 --build-arg "NEXT_PUBLIC_GA_ID=$GaId" -t osantos-portfolio:latest $RepoRoot
} else {
    Write-Host "Skipping build (use -SkipBuild only when the image already exists locally)"
}

$target = "$SSHUser@$Ip"
$sshOpts = @("-i", $KeyPath, "-o", "StrictHostKeyChecking=accept-new", "-o", "ConnectTimeout=10")

Write-Step "Uploading deployment files and image to $target"
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("portfolio-deploy-" + [Guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
    $appEnv = "NEXT_PUBLIC_GA_ID=$GaId`n"
    Set-Content -Path (Join-Path $tmp "app.env") -Value $appEnv -NoNewline -Encoding ascii
    Copy-Item (Join-Path $RepoRoot "docker-compose.yml") $tmp
    Copy-Item (Join-Path $PSScriptRoot "remote-setup.sh") $tmp

    docker save osantos-portfolio:latest -o (Join-Path $tmp "image.tar")

    scp @sshOpts (Join-Path $tmp "docker-compose.yml") "${target}:/tmp/portfolio-docker-compose.yml"
    scp @sshOpts (Join-Path $tmp "app.env") "${target}:/tmp/portfolio-app.env"
    scp @sshOpts (Join-Path $PSScriptRoot "remote-setup.sh") "${target}:/tmp/remote-setup.sh"
    scp @sshOpts (Join-Path $tmp "image.tar") "${target}:/tmp/portfolio-image.tar"

    & ssh @sshOpts $target "sudo docker load < /tmp/portfolio-image.tar"
    & ssh @sshOpts $target "sudo bash /tmp/remote-setup.sh '$Domain'"
    & ssh @sshOpts $target "rm -f /tmp/portfolio-docker-compose.yml /tmp/portfolio-app.env /tmp/remote-setup.sh /tmp/portfolio-image.tar"
} finally {
    Remove-Item -Path $tmp -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Step "Verifying https://$Domain"
try {
    $response = Invoke-WebRequest -Uri "https://$Domain" -UseBasicParsing -TimeoutSec 30
    Write-Host "HTTP $($response.StatusCode) from https://$Domain"
} catch {
    Write-Host "warning: the site did not respond yet: $($_.Exception.Message)" -ForegroundColor Yellow
}

& ssh @sshOpts $target "sudo docker ps --filter name=oscore-portfolio-app --format '{{.Names}} {{.Status}}'"

Write-Host ""
Write-Host "Done: https://$Domain" -ForegroundColor Green