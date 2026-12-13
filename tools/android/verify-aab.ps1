# Tilmiz Osmanlıca: .aab dosyasının imzalı olduğunu ve doğru yükleme anahtarıyla imzalandığını doğrular.
# release.ps1 derlemeden sonra çağırır; elle de çalışır:
#   powershell -ExecutionPolicy Bypass -File tools\android\verify-aab.ps1 [dist\twa\tilmiz-osmanlica.aab]
# 1) META-INF içinde imza dosyası (.RSA/.DSA/.EC) var mı (D:\Reel\scripts\build-release.ps1'deki gibi)
# 2) keytool ile imza sertifikasının SHA-256 parmak izi, Tilmiz yükleme anahtarınınkiyle aynı mı
param(
  [string]$Aab = (Join-Path (Split-Path (Split-Path $PSScriptRoot)) "dist\twa\tilmiz-osmanlica.aab"),
  [string]$Expected = "9E:45:DC:7D:18:F3:66:8C:0E:12:9D:B0:57:CF:5F:C6:FA:2A:31:C8:E1:D0:74:BA:9D:53:95:B9:72:44:E4:E9",
  [string]$JavaHome = "D:\Tilmiz\Android\jdk-17.0.21.1+2"
)
$ErrorActionPreference = "Stop"
if (-not (Test-Path $Aab)) { Write-Host "AAB bulunamadı: $Aab" -ForegroundColor Red; exit 1 }

Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [IO.Compression.ZipFile]::OpenRead((Resolve-Path $Aab))
try { $sig = @($zip.Entries | Where-Object { $_.FullName -match '^META-INF/.+\.(RSA|DSA|EC)$' }) } finally { $zip.Dispose() }
if ($sig.Count -eq 0) { Write-Host "AAB imzalı değil (META-INF içinde imza yok). Şifreyi ve TILMIZ_KEYSTORE ayarını kontrol et." -ForegroundColor Red; exit 1 }

$keytool = Join-Path $JavaHome "bin\keytool.exe"
if (-not (Test-Path $keytool)) { Write-Host "keytool bulunamadı ($keytool); yalnızca META-INF denetlendi: imzalı." -ForegroundColor Yellow; exit 0 }
$txt = (& $keytool -printcert -jarfile (Resolve-Path $Aab) 2>&1) -join "`n"
$m = [regex]::Match($txt, 'SHA256:\s*([0-9A-F:]{95})')
if (-not $m.Success) { Write-Host "İmza sertifikası okunamadı:`n$txt" -ForegroundColor Red; exit 1 }
if ($m.Groups[1].Value -ne $Expected) {
  Write-Host "AAB başka bir anahtarla imzalanmış!`n  bulunan:  $($m.Groups[1].Value)`n  beklenen: $Expected" -ForegroundColor Red; exit 1
}
Write-Host "İmza doğrulandı: Tilmiz yükleme anahtarı (SHA-256 $($Expected.Substring(0, 11))…)." -ForegroundColor Green
