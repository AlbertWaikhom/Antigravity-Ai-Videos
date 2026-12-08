$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

New-Item -ItemType Directory -Force -Path "out\chapters" | Out-Null

# Chapter frame ranges in MainVideo (accounting for 15-frame TransitionSeries overlaps)
$Chapters = @(
  @{ Name = "01-hook"; Range = "0-885" },
  @{ Name = "02-overview"; Range = "886-1840" },
  @{ Name = "03-feature1"; Range = "1841-2747" },
  @{ Name = "04-feature2"; Range = "2748-3613" },
  @{ Name = "05-feature3"; Range = "3614-4588" },
  @{ Name = "06-outro"; Range = "4589-5279" }
)

$ConcatList = @()
foreach ($ch in $Chapters) {
  $OutFile = "out\chapters\$($ch.Name).mp4"
  Write-Host "Rendering $($ch.Name) (frames $($ch.Range))..."
  npx remotion render src/index.ts MainVideo $OutFile --frames=$($ch.Range) --concurrency=4
  $ConcatList += "file 'chapters/$($ch.Name).mp4'"
}

$ConcatFile = "out\chapters.txt"
$ConcatList | Set-Content -Path $ConcatFile -Encoding ASCII

Write-Host "Stitching chapters with FFmpeg..."
ffmpeg -y -f concat -safe 0 -i $ConcatFile -c copy "out\product-explainer-stitched.mp4"
Write-Host "Done: out\product-explainer-stitched.mp4"
