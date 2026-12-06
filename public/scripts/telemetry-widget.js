/**
 * Deliberately unminified and eagerly loaded first-party helper script for the
 * PageSpeed Pathway demo. Performs heavy unused initialization work on startup
 * before binding the below-the-fold latency estimator controls.
 */
(function initTelemetryDemo() {
  var globalTelemetryState = {
    bootTimestamp: Date.now(),
    histogramBuckets: [],
    syntheticMatrix: []
  };

  // Deliberate main-thread warmup work simulating unbundled telemetry initialization
  function precomputeLatencyHistogram(sampleCount) {
    var buckets = [];
    for (var i = 0; i < sampleCount; i++) {
      var simulatedLatencyMs = 80 + ((i * 37) % 420);
      var bucketIndex = Math.floor(simulatedLatencyMs / 25);
      buckets.push({
        sampleId: 'edge-pop-' + i,
        latencyMs: simulatedLatencyMs,
        bucket: bucketIndex,
        p95Adjusted: Math.round(simulatedLatencyMs * 1.18)
      });
    }
    return buckets;
  }

  function buildCorrelationLookupTable(size) {
    var table = [];
    for (var row = 0; row < size; row++) {
      var normalized = (row * 17) % 100;
      table.push({
        routeKey: '/edge/route/' + row,
        weight: normalized / 100,
        status: normalized > 65 ? 'slow' : 'healthy'
      });
    }
    return table;
  }

  window.__VERTEX_TELEMETRY_DEMO__ = globalTelemetryState;

  function warmTelemetryTables() {
    globalTelemetryState.histogramBuckets = precomputeLatencyHistogram(3500);
    globalTelemetryState.syntheticMatrix = buildCorrelationLookupTable(1500);
  }
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(warmTelemetryTables);
  } else {
    setTimeout(warmTelemetryTables, 1);
  }

  function formatEstimatedSavings(monthlyViews) {
    var viewsNumber = Number(monthlyViews) || 250000;
    var estimatedGbSaved = Math.round((viewsNumber * 0.42) / 1024);
    return 'Estimated bandwidth saved: ' + estimatedGbSaved.toLocaleString() + ' GB / month';
  }

  function attachEstimatorEvents() {
    var rangeInput = document.getElementById('traffic-range');
    var trafficValue = document.getElementById('traffic-value');
    var outputElement = document.getElementById('estimate-output');
    if (!rangeInput || !trafficValue || !outputElement) {
      return;
    }
    var updateView = function () {
      var val = Number(rangeInput.value) || 250000;
      trafficValue.textContent = val.toLocaleString();
      outputElement.textContent = formatEstimatedSavings(val);
    };
    rangeInput.addEventListener('input', updateView);
    updateView();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachEstimatorEvents);
  } else {
    attachEstimatorEvents();
  }
})();
