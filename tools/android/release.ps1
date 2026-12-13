# Tilmiz Osmanlıca: Play'e yüklenecek imzalı .aab üretir.
# Şifre yalnızca bu pencerede sorulur, hiçbir dosyaya yazılmaz.
# Kullanım (PowerShell, depo kökünde):  powershell -ExecutionPolicy Bypass -File tools\android\release.ps1
# İmza: Tilmiz'in yükleme anahtarı (kullanıcı kararı, 8 Aralık 2026); Play birden çok uygulamada aynı yükleme anahtarına izin verir.
param(
  [string]$Keystore = "D:\Tilmiz\tilmiz-imza\tilmiz-upload.keystore",
  [string]$Alias = "tilmiz",
  [string]$Project = "D:\Tilmiz\Android\osmanlica-twa"
)
$ErrorActionPreference = "Stop"
$env:JAVA_HOME = "D:\Tilmiz\Android\jdk-17.0.21.1+2"
$env:GRADLE_USER_HOME = "D:\Tilmiz\Android\gradle-home"
$repo = Split-Path (Split-Path $PSScriptRoot)
if (-not (Test-Path $Keystore)) { throw "İmza anahtarı bulunamadı: $Keystore" }
if (-not (Test-Path $Project)) { throw "Android projesi yok: $Project (önce tools/android/generate.mjs)" }

$sec = Read-Host "Tilmiz imza anahtarının şifresi" -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
try {
  $env:TILMIZ_KS_PASS = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  $env:TILMIZ_KEYSTORE = $Keystore
  $env:TILMIZ_KEY_ALIAS = $Alias
  Push-Location $Project
  try { & .\gradlew.bat --no-daemon bundleRelease assembleRelease; if ($LASTEXITCODE -ne 0) { throw "gradle başarısız" } }
  finally { Pop-Location }
}
finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
  Remove-Item Env:TILMIZ_KS_PASS, Env:TILMIZ_KEYSTORE, Env:TILMIZ_KEY_ALIAS -ErrorAction SilentlyContinue
}
$out = Join-Path $repo "dist\twa"
New-Item -ItemType Directory -Force $out | Out-Null
Copy-Item "$Project\app\build\outputs\bundle\release\app-release.aab" "$out\tilmiz-osmanlica.aab" -Force
Copy-Item "$Project\app\build\outputs\apk\release\app-release.apk" "$out\tilmiz-osmanlica.apk" -Force
# İmza doğrulaması: imzasız ya da yanlış anahtarla imzalı paket Play'e yüklenmesin
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "verify-aab.ps1") -Aab "$out\tilmiz-osmanlica.aab"
if ($LASTEXITCODE -ne 0) { throw "AAB imza doğrulaması başarısız; Play'e yükleme." }
Write-Host "`nHazır: $out\tilmiz-osmanlica.aab (Play'e yüklenecek)" -ForegroundColor Green
