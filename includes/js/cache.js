// Handling cache
// Caching is now handled by cache.html + iframe_cache.js for firmware based caching
// This way we dont cache just everything for everyone. faster caching.

window.addEventListener('load', function () {
     var isPS4User = isPS4Console();

     // The main page has no AppCache manifest of its own. Its applicationCache
     // status is therefore UNCACHED even when the firmware iframe cache is ready.
     // Use a firmware-specific completion marker written by cache.html instead.
     var fwVersion = (typeof getPs4FwVersion === 'function') ? getPs4FwVersion() : null;
     var cacheReady = false;
     if (fwVersion) {
         try {
             cacheReady = localStorage.getItem('ghassan_webkit_cache_ready_' + fwVersion) === '1';
         } catch (e) {}
     }

     // Only run the first-time cache flow. Do not redirect on every normal page load.
     if (isPS4User && fwVersion && !cacheReady && !devMode) {
         window.location.href = testModeUrl('./cache.html');
     }
 });

// Used if terminating cache process early
function terminateCache() {
    if (window.applicationCache) {
        // Status 3 is 'downloading', Status 1 is 'checking'
        if (window.applicationCache.status === 3 || window.applicationCache.status === 1) {
            console.log("Terminating cache process to save memory...");
            window.applicationCache.abort();
            var appTitle = (typeof projectName !== 'undefined') ? projectName : "GHASSAN WEBKIT";
            document.title = appTitle;
            window.applicationCache.removeEventListener("progress", null);
            window.applicationCache.oncached = null;
            window.applicationCache.onupdateready = null;
        }
    }
}