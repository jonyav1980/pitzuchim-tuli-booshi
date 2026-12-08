param(
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$rootPrefix = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:8765/")

try {
    $listener.Start()
} catch {
    Write-Error "Could not start the local game server at http://127.0.0.1:8765/: $($_.Exception.Message)"
    exit 1
}

$contentTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css" = "text/css; charset=utf-8"
    ".js" = "text/javascript; charset=utf-8"
    ".mp4" = "video/mp4"
    ".ttf" = "font/ttf"
    ".wav" = "audio/wav"
}

$url = "http://127.0.0.1:8765/"
Write-Host "פיצוחים של תולי ובושי פועל בכתובת $url"
Write-Host "לחצו Ctrl+C בחלון הזה כדי לעצור את השרת."
if (-not $NoBrowser) {
    Start-Process $url
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
        if ([string]::IsNullOrWhiteSpace($relativePath)) {
            $relativePath = "index.html"
        }

        $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath))
        if (-not $filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
            $context.Response.StatusCode = 403
            $context.Response.Close()
            continue
        }

        if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
            $context.Response.StatusCode = 404
            $context.Response.Close()
            continue
        }

        $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
        if (-not $contentTypes.ContainsKey($extension)) {
            $context.Response.StatusCode = 415
            $context.Response.Close()
            continue
        }

        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $response = $context.Response
        $response.ContentType = $contentTypes[$extension]
        $response.Headers["Accept-Ranges"] = "bytes"
        $offset = 0L
        $length = [long]$bytes.Length
        $rangeHeader = $context.Request.Headers["Range"]
        if ($rangeHeader) {
            $rangeMatch = [regex]::Match($rangeHeader, "^bytes=(\d*)-(\d*)$")
            $rangeValid = $rangeMatch.Success
            $rangeStart = 0L
            $rangeEnd = [long]$bytes.Length - 1

            if ($rangeValid -and [string]::IsNullOrEmpty($rangeMatch.Groups[1].Value)) {
                $suffixLength = 0L
                $rangeValid = [long]::TryParse($rangeMatch.Groups[2].Value, [ref]$suffixLength) -and $suffixLength -gt 0
                if ($rangeValid) {
                    $rangeStart = [Math]::Max(0, [long]$bytes.Length - $suffixLength)
                }
            } elseif ($rangeValid) {
                $rangeValid = [long]::TryParse($rangeMatch.Groups[1].Value, [ref]$rangeStart)
                if ($rangeValid -and -not [string]::IsNullOrEmpty($rangeMatch.Groups[2].Value)) {
                    $rangeValid = [long]::TryParse($rangeMatch.Groups[2].Value, [ref]$rangeEnd)
                }
            }

            if (-not $rangeValid -or $rangeStart -ge $bytes.Length -or $rangeStart -gt $rangeEnd) {
                $response.StatusCode = 416
                $response.Headers["Content-Range"] = "bytes */$($bytes.Length)"
                $response.Close()
                continue
            }

            $rangeEnd = [Math]::Min($rangeEnd, [long]$bytes.Length - 1)
            $offset = $rangeStart
            $length = $rangeEnd - $rangeStart + 1
            $response.StatusCode = 206
            $response.Headers["Content-Range"] = "bytes $rangeStart-$rangeEnd/$($bytes.Length)"
        }

        $response.ContentLength64 = $length
        if ($context.Request.HttpMethod -ne "HEAD" -and $length -gt 0) {
            $response.OutputStream.Write($bytes, [int]$offset, [int]$length)
        }
        $response.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
