export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createPageHandler = function() {
            return (()=>{
                var __webpack_modules__ = {
                    "./src/services/bandReceiver.js" (__unused_rspack_module, exports) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.interconnect"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.file"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.vibrator"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const MAP_FILE_URI = 'internal://files/map_latest.jpg';
                        const MAX_CHUNKS = 32;
                        const MAX_IMAGE_BYTES = 49152;
                        const ASSEMBLY_TIMEOUT_MS = 4000;
                        const VIBRATE_GAP_MS = 260;
                        const MOCK_INTERVAL_MS = 4000;
                        const VALID_ARROWS = [
                            'straight',
                            'left',
                            'right',
                            'slight_left',
                            'slight_right',
                            'u_turn',
                            'roundabout',
                            'arrive'
                        ];
                        const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
                        const BASE64_LUT = new Int16Array(128);
                        for(let i = 0; i < 128; i++)BASE64_LUT[i] = -1;
                        for(let i = 0; i < BASE64_CHARS.length; i++)BASE64_LUT[BASE64_CHARS.charCodeAt(i)] = i;
                        const MOCK_MAP_BYTE_SIZE = 3046;
                        const MOCK_MAP_BASE64 = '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';
                        const MOCK_STEPS = [
                            {
                                arrow: 'right',
                                dist: '150 m',
                                street: 'Xuan Thuy',
                                eta: '13:45',
                                vibrate: 2,
                                mode: 'map',
                                sendMap: true
                            },
                            {
                                arrow: 'straight',
                                dist: '220 m',
                                street: 'Cau Giay',
                                eta: '13:46',
                                vibrate: 0,
                                mode: 'map',
                                sendMap: false
                            },
                            {
                                arrow: 'slight_left',
                                dist: '80 m',
                                street: 'Nguyen Phong Sac',
                                eta: '13:48',
                                vibrate: 1,
                                mode: 'arrow',
                                sendMap: false
                            },
                            {
                                arrow: 'roundabout',
                                dist: '40 m',
                                street: 'Tran Thai Tong',
                                eta: '13:49',
                                vibrate: 2,
                                mode: 'map',
                                sendMap: true
                            },
                            {
                                arrow: 'u_turn',
                                dist: '30 m',
                                street: 'Duy Tan',
                                eta: '13:51',
                                vibrate: 2,
                                mode: 'arrow',
                                sendMap: false
                            },
                            {
                                arrow: 'arrive',
                                dist: '0 m',
                                street: 'FPT Tower - Dich Vong',
                                eta: '13:52',
                                vibrate: 3,
                                mode: 'map',
                                sendMap: true
                            }
                        ];
                        function base64ToUint8Array(input) {
                            if ('string' != typeof input || 0 === input.length) return null;
                            const commaIdx = input.indexOf(',');
                            const raw = commaIdx >= 0 ? input.slice(commaIdx + 1) : input;
                            let cleanLen = 0;
                            let padding = 0;
                            const maxCleanLen = 4 * Math.ceil(MAX_IMAGE_BYTES / 3) + 4;
                            for(let i = 0; i < raw.length; i++){
                                const code = raw.charCodeAt(i);
                                if (10 !== code && 13 !== code && 32 !== code && 9 !== code) {
                                    if (61 === code) {
                                        padding++;
                                        cleanLen++;
                                    } else {
                                        if (!(code < 128) || !(BASE64_LUT[code] >= 0)) return null;
                                        cleanLen++;
                                    }
                                    if (cleanLen > maxCleanLen) {
                                        console.warn('[BandReceiver] Image payload exceeds max byte cap');
                                        return null;
                                    }
                                }
                            }
                            if (cleanLen < 4 || cleanLen % 4 !== 0 || padding > 2) return null;
                            const byteLen = cleanLen / 4 * 3 - padding;
                            if (byteLen <= 0 || byteLen > MAX_IMAGE_BYTES) return null;
                            const out = new Uint8Array(byteLen);
                            let outIdx = 0;
                            let buf = 0;
                            let bits = 0;
                            for(let i = 0; i < raw.length; i++){
                                const code = raw.charCodeAt(i);
                                if (10 !== code && 13 !== code && 32 !== code && 9 !== code && 61 !== code) {
                                    buf = buf << 6 | BASE64_LUT[code];
                                    bits += 6;
                                    if (bits >= 8) {
                                        bits -= 8;
                                        if (outIdx < byteLen) out[outIdx++] = buf >> bits & 0xff;
                                    }
                                }
                            }
                            return out;
                        }
                        function hasValidImageHeader(bytes) {
                            if (!bytes || bytes.length < 8) return false;
                            const isJpeg = 0xff === bytes[0] && 0xd8 === bytes[1];
                            const isPng = 0x89 === bytes[0] && 0x50 === bytes[1] && 0x4e === bytes[2] && 0x47 === bytes[3];
                            return isJpeg || isPng;
                        }
                        function normalizeArrow(arrow) {
                            if ('string' != typeof arrow) return 'straight';
                            const key = arrow.toLowerCase().trim();
                            return VALID_ARROWS.indexOf(key) >= 0 ? key : 'straight';
                        }
                        class BandReceiver {
                            constructor(){
                                this.conn = null;
                                this.onNavUpdate = null;
                                this.onMapUpdated = null;
                                this.onConnectionChange = null;
                                this.onMockStateChange = null;
                                this.currentFrameId = null;
                                this.expectedTotal = 0;
                                this.expectedSize = 0;
                                this.chunks = null;
                                this.receivedCount = 0;
                                this.assemblyTimer = null;
                                this.isWriting = false;
                                this.pendingBytes = null;
                                this.vibrateTimers = [];
                                this.mockTimer = null;
                                this.mockStepIndex = 0;
                                this.isMockRunning = false;
                                this.isUsingMockOnly = false;
                            }
                            start(options = {}) {
                                this.onNavUpdate = 'function' == typeof options.onNavUpdate ? options.onNavUpdate : null;
                                this.onMapUpdated = 'function' == typeof options.onMapUpdated ? options.onMapUpdated : null;
                                this.onConnectionChange = 'function' == typeof options.onConnectionChange ? options.onConnectionChange : null;
                                this.onMockStateChange = 'function' == typeof options.onMockStateChange ? options.onMockStateChange : null;
                                this.isUsingMockOnly = Boolean(options.useMock);
                                if (this.isUsingMockOnly) return void this.startMockDemo();
                                this._initInterconnect();
                            }
                            stop() {
                                this.stopMockDemo(false);
                                this._clearAssembly();
                                this._clearVibrationTimers();
                                this.pendingBytes = null;
                                this.isWriting = false;
                                if (this.conn) {
                                    try {
                                        this.conn.onopen = null;
                                        this.conn.onmessage = null;
                                        this.conn.onclose = null;
                                        this.conn.onerror = null;
                                    } catch (e) {
                                        console.warn('[BandReceiver] Failed to unbind interconnect callbacks');
                                    }
                                    this.conn = null;
                                }
                                this.cleanupTempFile();
                            }
                            _initInterconnect() {
                                if (!_system.default || 'function' != typeof _system.default.instance) {
                                    console.warn('[BandReceiver] @system.interconnect unavailable in this runtime');
                                    this._emitConnection(false);
                                    return;
                                }
                                try {
                                    const conn = _system.default.instance();
                                    this.conn = conn;
                                    if ('function' == typeof conn.getReadyState) conn.getReadyState({
                                        success: (res)=>{
                                            const connected = Boolean(res && 1 === res.status);
                                            this._emitConnection(connected);
                                        },
                                        fail: (err, code)=>{
                                            console.warn(`[BandReceiver] getReadyState failed: ${code}`);
                                            this._emitConnection(false);
                                        }
                                    });
                                    conn.onopen = ()=>{
                                        console.info('[BandReceiver] Interconnect opened');
                                        this._emitConnection(true);
                                    };
                                    conn.onclose = (res)=>{
                                        const code = res && void 0 !== res.code ? res.code : '';
                                        console.info(`[BandReceiver] Interconnect closed: ${code}`);
                                        this._clearAssembly();
                                        this._emitConnection(false);
                                    };
                                    conn.onerror = (err)=>{
                                        console.warn('[BandReceiver] Interconnect error', err);
                                        this._clearAssembly();
                                        this._emitConnection(false);
                                    };
                                    conn.onmessage = (res)=>{
                                        this._emitConnection(true);
                                        this._handleIncoming(res && void 0 !== res.data ? res.data : res);
                                    };
                                } catch (e) {
                                    console.warn('[BandReceiver] Interconnect init failed', e);
                                    this._emitConnection(false);
                                }
                            }
                            _emitConnection(connected) {
                                if (this.onConnectionChange) this.onConnectionChange(Boolean(connected));
                            }
                            _handleIncoming(rawData) {
                                if (null == rawData) return;
                                let pkt = null;
                                if ('string' == typeof rawData) {
                                    try {
                                        pkt = JSON.parse(rawData);
                                    } catch (e) {
                                        console.warn('[BandReceiver] Dropped malformed JSON packet');
                                        return;
                                    }
                                } else {
                                    if ('object' != typeof rawData) return;
                                    pkt = rawData;
                                }
                                if (!pkt || 'string' != typeof pkt.type) return;
                                if ('nav' === pkt.type) this._handleNavPacket(pkt);
                                else if ('map_img' === pkt.type) this._handleMapChunk(pkt);
                                else console.warn(`[BandReceiver] Ignored unknown packet type: ${pkt.type}`);
                            }
                            _handleNavPacket(pkt) {
                                const navData = {
                                    arrow: normalizeArrow(pkt.arrow),
                                    dist: 'string' == typeof pkt.dist && pkt.dist.trim() ? pkt.dist.trim() : '--',
                                    street: 'string' == typeof pkt.street ? pkt.street.trim() : '',
                                    eta: 'string' == typeof pkt.eta ? pkt.eta.trim() : '',
                                    mode: 'arrow' === pkt.mode ? 'arrow' : 'map',
                                    vibrate: Number(pkt.vibrate) || 0
                                };
                                if (this.onNavUpdate) this.onNavUpdate(navData);
                                if (navData.vibrate > 0) this.triggerVibration(navData.vibrate);
                            }
                            _handleMapChunk(pkt) {
                                const seq = Number(pkt.seq);
                                const total = Number(pkt.total);
                                const frameId = void 0 !== pkt.id && null !== pkt.id ? String(pkt.id) : 'default';
                                const chunkData = 'string' == typeof pkt.payload ? pkt.payload : pkt.data;
                                let size = 0;
                                if (void 0 !== pkt.size && null !== pkt.size) {
                                    size = Number(pkt.size);
                                    if (!Number.isFinite(size) || size <= 0 || size > MAX_IMAGE_BYTES) return void console.warn('[BandReceiver] Dropped map_img chunk with invalid size');
                                }
                                if (!Number.isInteger(total) || total < 1 || total > MAX_CHUNKS || !Number.isInteger(seq) || seq < 0 || seq >= total || 'string' != typeof chunkData || 0 === chunkData.length) return void console.warn('[BandReceiver] Dropped invalid map_img chunk');
                                const isNewFrame = !this.chunks || 0 === seq || this.currentFrameId !== frameId || this.expectedTotal !== total;
                                if (isNewFrame) {
                                    this._clearAssembly();
                                    this.currentFrameId = frameId;
                                    this.expectedTotal = total;
                                    this.expectedSize = size;
                                    this.chunks = new Array(total);
                                    this.receivedCount = 0;
                                } else if (size > 0 && 0 === this.expectedSize) this.expectedSize = size;
                                this._resetAssemblyTimer();
                                if (void 0 !== this.chunks[seq]) return;
                                this.chunks[seq] = chunkData;
                                this.receivedCount++;
                                if (this.receivedCount === this.expectedTotal) {
                                    const expectedSize = this.expectedSize;
                                    let joined = '';
                                    try {
                                        joined = this.chunks.join('');
                                    } catch (e) {
                                        console.warn('[BandReceiver] Chunk join failed');
                                        this._clearAssembly();
                                        return;
                                    }
                                    this._clearAssembly();
                                    const bytes = base64ToUint8Array(joined);
                                    joined = '';
                                    if (!bytes || !hasValidImageHeader(bytes)) return void console.warn('[BandReceiver] Dropped corrupted or unsupported image payload');
                                    if (expectedSize > 0 && bytes.length !== expectedSize) console.warn(`[BandReceiver] Image byte size mismatch (expected ${expectedSize}, got ${bytes.length})`);
                                    this._writeMapFile(bytes);
                                }
                            }
                            _resetAssemblyTimer() {
                                if (null !== this.assemblyTimer) {
                                    clearTimeout(this.assemblyTimer);
                                    this.assemblyTimer = null;
                                }
                                this.assemblyTimer = setTimeout(()=>{
                                    console.warn('[BandReceiver] Discarded incomplete map_img frame (timeout)');
                                    this._clearAssembly();
                                }, ASSEMBLY_TIMEOUT_MS);
                            }
                            _clearAssembly() {
                                if (null !== this.assemblyTimer) {
                                    clearTimeout(this.assemblyTimer);
                                    this.assemblyTimer = null;
                                }
                                this.currentFrameId = null;
                                this.expectedTotal = 0;
                                this.expectedSize = 0;
                                this.chunks = null;
                                this.receivedCount = 0;
                            }
                            _writeMapFile(bytes) {
                                if (!_system2.default || 'function' != typeof _system2.default.writeArrayBuffer) return void console.warn('[BandReceiver] @system.file unavailable');
                                if (this.isWriting) {
                                    this.pendingBytes = bytes;
                                    return;
                                }
                                this.isWriting = true;
                                _system2.default.writeArrayBuffer({
                                    uri: MAP_FILE_URI,
                                    buffer: bytes,
                                    position: 0,
                                    append: false,
                                    success: ()=>{
                                        this.isWriting = false;
                                        const cacheBustedUri = `${MAP_FILE_URI}?t=${Date.now()}`;
                                        if (this.onMapUpdated) this.onMapUpdated(cacheBustedUri);
                                        this._flushPendingWrite();
                                    },
                                    fail: (err, code)=>{
                                        this.isWriting = false;
                                        console.warn(`[BandReceiver] writeArrayBuffer failed: ${code}`, err);
                                        this._flushPendingWrite();
                                    }
                                });
                            }
                            _flushPendingWrite() {
                                if (this.pendingBytes) {
                                    const next = this.pendingBytes;
                                    this.pendingBytes = null;
                                    this._writeMapFile(next);
                                }
                            }
                            cleanupTempFile() {
                                if (!_system2.default || 'function' != typeof _system2.default.delete) return;
                                try {
                                    _system2.default.delete({
                                        uri: MAP_FILE_URI,
                                        success: ()=>{
                                            console.info('[BandReceiver] Cleaned up temp map file');
                                        },
                                        fail: ()=>{}
                                    });
                                } catch (e) {}
                            }
                            triggerVibration(count) {
                                const pulses = Math.max(0, Math.min(3, Math.round(Number(count) || 0)));
                                if (0 === pulses) return;
                                if (!_system3.default || 'function' != typeof _system3.default.vibrate) return;
                                this._clearVibrationTimers();
                                for(let i = 0; i < pulses; i++){
                                    const timer = setTimeout(()=>{
                                        try {
                                            _system3.default.vibrate({
                                                mode: 'short'
                                            });
                                        } catch (e) {
                                            console.warn('[BandReceiver] vibrator.vibrate failed');
                                        }
                                    }, i * VIBRATE_GAP_MS);
                                    this.vibrateTimers.push(timer);
                                }
                            }
                            _clearVibrationTimers() {
                                for(let i = 0; i < this.vibrateTimers.length; i++)clearTimeout(this.vibrateTimers[i]);
                                this.vibrateTimers = [];
                            }
                            toggleMockDemo() {
                                if (this.isMockRunning) this.stopMockDemo(true);
                                else this.startMockDemo();
                                return this.isMockRunning;
                            }
                            startMockDemo() {
                                this.stopMockDemo(false);
                                this.isMockRunning = true;
                                this.mockStepIndex = 0;
                                if (this.onMockStateChange) this.onMockStateChange(true);
                                this._emitConnection(true);
                                this._runMockStep();
                                this.mockTimer = setInterval(()=>{
                                    this._runMockStep();
                                }, MOCK_INTERVAL_MS);
                            }
                            stopMockDemo(restoreConnectionState = true) {
                                if (null !== this.mockTimer) {
                                    clearInterval(this.mockTimer);
                                    this.mockTimer = null;
                                }
                                const wasRunning = this.isMockRunning;
                                this.isMockRunning = false;
                                if (this.onMockStateChange && wasRunning) this.onMockStateChange(false);
                                if (restoreConnectionState && !this.conn) this._emitConnection(false);
                            }
                            _runMockStep() {
                                const step = MOCK_STEPS[this.mockStepIndex % MOCK_STEPS.length];
                                const frameId = `mock_${this.mockStepIndex}`;
                                this.mockStepIndex++;
                                this._handleIncoming(JSON.stringify({
                                    type: 'nav',
                                    arrow: step.arrow,
                                    dist: step.dist,
                                    street: step.street,
                                    eta: step.eta,
                                    vibrate: step.vibrate,
                                    mode: step.mode
                                }));
                                if (step.sendMap) {
                                    const total = 4;
                                    const chunkSize = Math.ceil(MOCK_MAP_BASE64.length / total);
                                    for(let seq = 0; seq < total; seq++){
                                        const part = MOCK_MAP_BASE64.slice(seq * chunkSize, (seq + 1) * chunkSize);
                                        this._handleIncoming(JSON.stringify({
                                            type: 'map_img',
                                            id: frameId,
                                            seq: seq,
                                            total: total,
                                            size: MOCK_MAP_BYTE_SIZE,
                                            payload: part
                                        }));
                                    }
                                }
                            }
                        }
                        var _default = exports["default"] = new BandReceiver();
                    }
                };
                var __webpack_module_cache__ = {};
                function __webpack_require__(moduleId) {
                    var cachedModule = __webpack_module_cache__[moduleId];
                    if (void 0 !== cachedModule) return cachedModule.exports;
                    var module = __webpack_module_cache__[moduleId] = {
                        exports: {}
                    };
                    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
                    return module.exports;
                }
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.12";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.12";
                })();
                var __webpack_exports__ = {};
                (()=>{
                    var $app_style$ = [
                        [
                            [
                                [
                                    0,
                                    "page-root"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "490px",
                                backgroundColor: "#000000",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "flex-start"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "top-zone"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "240px",
                                backgroundColor: "#000000",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "map-container"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "240px",
                                backgroundColor: "#000000",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "map-image"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "240px",
                                objectFit: "cover"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "arrow-fallback-box"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "240px",
                                backgroundColor: "#000000",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                paddingTop: "22px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hero-halo"
                                ]
                            ],
                            {
                                width: "142px",
                                height: "142px",
                                borderRadius: "71px",
                                backgroundColor: "#111622",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hero-arrow"
                                ]
                            ],
                            {
                                width: "112px",
                                height: "112px",
                                objectFit: "contain"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fallback-hint"
                                ]
                            ],
                            {
                                marginTop: "14px",
                                fontSize: "13px",
                                fontWeight: "bold",
                                color: "#64748b",
                                letterSpacing: "1px",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "demo-badge"
                                ]
                            ],
                            {
                                position: "absolute",
                                top: "18px",
                                right: "14px",
                                paddingTop: "2px",
                                paddingRight: "8px",
                                paddingBottom: "2px",
                                paddingLeft: "8px",
                                borderRadius: "10px",
                                backgroundColor: "#0f172a",
                                borderTopColor: "#38bdf8",
                                borderRightColor: "#38bdf8",
                                borderBottomColor: "#38bdf8",
                                borderLeftColor: "#38bdf8",
                                borderStyle: "solid",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "demo-badge-text"
                                ]
                            ],
                            {
                                fontSize: "11px",
                                fontWeight: "bold",
                                color: "#38bdf8"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mid-zone"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "130px",
                                backgroundColor: "#000000",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                paddingTop: "4px",
                                paddingRight: "8px",
                                paddingBottom: "4px",
                                paddingLeft: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mid-map-row"
                                ]
                            ],
                            {
                                width: "176px",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mid-arrow"
                                ]
                            ],
                            {
                                width: "56px",
                                height: "56px",
                                objectFit: "contain",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mid-arrow-col"
                                ]
                            ],
                            {
                                width: "176px",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dist-text"
                                ]
                            ],
                            {
                                width: "176px",
                                fontSize: "38px",
                                fontWeight: "bold",
                                color: "#ffffff",
                                textAlign: "center",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dist-text-lg"
                                ]
                            ],
                            {
                                width: "176px",
                                fontSize: "44px",
                                fontWeight: "bold",
                                color: "#ffd60a",
                                textAlign: "center",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dist-urgent"
                                ]
                            ],
                            {
                                color: "#ffd60a"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "turn-label"
                                ]
                            ],
                            {
                                marginTop: "6px",
                                width: "172px",
                                fontSize: "19px",
                                fontWeight: "bold",
                                color: "#e2e8f0",
                                textAlign: "center",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "divider"
                                ]
                            ],
                            {
                                width: "144px",
                                height: "1px",
                                backgroundColor: "#1e2430"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bottom-zone"
                                ]
                            ],
                            {
                                width: "192px",
                                height: "119px",
                                backgroundColor: "#000000",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                paddingTop: "8px",
                                paddingRight: "14px",
                                paddingBottom: "24px",
                                paddingLeft: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "street-text"
                                ]
                            ],
                            {
                                width: "164px",
                                fontSize: "19px",
                                lineHeight: "24px",
                                fontWeight: "bold",
                                color: "#f1f5f9",
                                textAlign: "center",
                                lines: 2,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-row"
                                ]
                            ],
                            {
                                marginTop: "8px",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bt-dot"
                                ]
                            ],
                            {
                                width: "10px",
                                height: "10px",
                                borderRadius: "5px",
                                marginRight: "7px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bt-on"
                                ]
                            ],
                            {
                                backgroundColor: "#22c55e"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bt-off"
                                ]
                            ],
                            {
                                backgroundColor: "#ef4444"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "eta-text"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#94a3b8",
                                lines: 1
                            }
                        ]
                    ];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.brightness"));
                        var _bandReceiver = _interopRequireDefault(__webpack_require__("./src/services/bandReceiver.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const ARROW_ICONS = {
                            straight: '/common/icons/arrow_straight.png',
                            left: '/common/icons/arrow_left.png',
                            right: '/common/icons/arrow_right.png',
                            slight_left: '/common/icons/arrow_slight_left.png',
                            slight_right: '/common/icons/arrow_slight_right.png',
                            u_turn: '/common/icons/arrow_u_turn.png',
                            roundabout: '/common/icons/arrow_roundabout.png',
                            arrive: '/common/icons/arrow_arrive.png'
                        };
                        const ARROW_LABELS = {
                            straight: 'Đi thẳng',
                            left: 'Rẽ trái',
                            right: 'Rẽ phải',
                            slight_left: 'Chếch trái',
                            slight_right: 'Chếch phải',
                            u_turn: 'Quay đầu',
                            roundabout: 'Vòng xuyến',
                            arrive: 'Đã đến nơi'
                        };
                        function isDistanceUrgent(distStr, arrow) {
                            if ('arrive' === arrow) return true;
                            if ('string' != typeof distStr) return false;
                            const normalized = distStr.toLowerCase().trim();
                            if (normalized.indexOf('km') >= 0) return false;
                            const match = normalized.match(/^(\d+(?:\.\d+)?)/);
                            if (!match) return false;
                            const meters = parseFloat(match[1]);
                            return meters >= 0 && meters <= 60;
                        }
                        var _default = exports.default = {
                            private: {
                                mode: 'map',
                                arrow: 'straight',
                                dist: '--',
                                street: 'BandNav Mini',
                                eta: '--:--',
                                mapImageSrc: '',
                                mapFailed: false,
                                isConnected: false,
                                isMockRunning: false
                            },
                            computed: {
                                showMap () {
                                    return 'map' === this.mode && '' !== this.mapImageSrc && !this.mapFailed;
                                },
                                arrowIcon () {
                                    return ARROW_ICONS[this.arrow] || ARROW_ICONS.straight;
                                },
                                turnLabel () {
                                    return ARROW_LABELS[this.arrow] || ARROW_LABELS.straight;
                                },
                                fallbackHint () {
                                    return 'arrow' === this.mode ? 'CHỈ MŨI TÊN' : 'ĐANG CHỜ BẢN ĐỒ';
                                },
                                distDisplay () {
                                    return this.dist && this.dist.length > 0 ? this.dist : '--';
                                },
                                streetDisplay () {
                                    return this.street && this.street.length > 0 ? this.street : 'Chưa có dữ liệu';
                                },
                                etaDisplay () {
                                    return this.eta && this.eta.length > 0 ? `ETA ${this.eta}` : 'ETA --:--';
                                },
                                isUrgent () {
                                    return isDistanceUrgent(this.dist, this.arrow);
                                }
                            },
                            onInit () {
                                this.setKeepScreenOn(true);
                                _bandReceiver.default.start({
                                    useMock: false,
                                    onNavUpdate: (nav)=>{
                                        this.arrow = nav.arrow;
                                        this.dist = nav.dist;
                                        this.street = nav.street || this.street;
                                        this.eta = nav.eta || this.eta;
                                        this.mode = nav.mode;
                                        if ('map' === nav.mode && this.mapFailed) this.mapFailed = false;
                                    },
                                    onMapUpdated: (uri)=>{
                                        this.mapFailed = false;
                                        this.mapImageSrc = uri;
                                    },
                                    onConnectionChange: (connected)=>{
                                        this.isConnected = connected;
                                    },
                                    onMockStateChange: (running)=>{
                                        this.isMockRunning = running;
                                    }
                                });
                            },
                            onShow () {
                                this.setKeepScreenOn(true);
                            },
                            onHide () {
                                this.setKeepScreenOn(false);
                            },
                            onDestroy () {
                                this.setKeepScreenOn(false);
                                _bandReceiver.default.stop();
                            },
                            onMapImageError () {
                                console.warn('[BandNav Mini] Failed to render mini-map image, switching to arrow fallback');
                                this.mapFailed = true;
                            },
                            toggleMockDemo () {
                                _bandReceiver.default.toggleMockDemo();
                            },
                            setKeepScreenOn (enabled) {
                                if (!_system.default || 'function' != typeof _system.default.setKeepScreenOn) return;
                                try {
                                    _system.default.setKeepScreenOn({
                                        keepScreenOn: Boolean(enabled),
                                        success: ()=>{
                                            console.info(`[BandNav Mini] keepScreenOn = ${enabled}`);
                                        },
                                        fail: (data, code)=>{
                                            console.warn(`[BandNav Mini] setKeepScreenOn failed: ${code}`, data);
                                        }
                                    });
                                } catch (e) {
                                    console.warn('[BandNav Mini] brightness API error');
                                }
                            }
                        };
                        const moduleOwn = exports.default || module.exports;
                        const accessors = [
                            'public',
                            'protected',
                            'private'
                        ];
                        if (moduleOwn.data && accessors.some(function(acc) {
                            return moduleOwn[acc];
                        })) throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
                        if (!moduleOwn.data) {
                            moduleOwn.data = {};
                            moduleOwn._descriptor = {};
                            accessors.forEach(function(acc) {
                                const accType = typeof moduleOwn[acc];
                                if ('object' === accType) {
                                    moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
                                    for(const name in moduleOwn[acc])moduleOwn._descriptor[name] = {
                                        access: acc
                                    };
                                } else if ('function' === accType) console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
                            });
                        }
                    };
                    var $app_template$ = function(vm) {
                        const _vm_ = vm || this;
                        return aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "page-root"
                                ]
                            }
                        }, [
                            aiot.__ce__("stack", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "top-zone"
                                    ]
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.showMap;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "map-container"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "map-image"
                                                    ],
                                                    src: function() {
                                                        return _vm_.mapImageSrc;
                                                    },
                                                    events: {
                                                        error: function(evt) {
                                                            return _vm_.onMapImageError(evt);
                                                        }
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ];
                                }),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return !_vm_.showMap;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "arrow-fallback-box"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "hero-halo"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hero-arrow"
                                                        ],
                                                        src: function() {
                                                            return _vm_.arrowIcon;
                                                        }
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fallback-hint"
                                                    ],
                                                    value: function() {
                                                        return _vm_.fallbackHint;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ];
                                }),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.isMockRunning;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "demo-badge"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "demo-badge-text"
                                                    ],
                                                    value: "DEMO"
                                                }
                                            }, [])
                                        ])
                                    ];
                                })
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "mid-zone"
                                    ]
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.showMap;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid-map-row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mid-arrow"
                                                    ],
                                                    src: function() {
                                                        return _vm_.arrowIcon;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "dist-text " + (_vm_.isUrgent ? "dist-urgent" : "");
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    },
                                                    value: function() {
                                                        return _vm_.distDisplay;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ];
                                }),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return !_vm_.showMap;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mid-arrow-col"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "dist-text-lg " + (_vm_.isUrgent ? "dist-urgent" : "");
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    },
                                                    value: function() {
                                                        return _vm_.distDisplay;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "turn-label"
                                                    ],
                                                    value: function() {
                                                        return _vm_.turnLabel;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ];
                                })
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "divider"
                                    ]
                                }
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "bottom-zone"
                                    ],
                                    events: {
                                        longpress: function(evt) {
                                            return _vm_.toggleMockDemo(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "street-text"
                                        ],
                                        value: function() {
                                            return _vm_.streetDisplay;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "status-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: function() {
                                                const $classValue$ = "bt-dot " + (_vm_.isConnected ? "bt-on" : "bt-off");
                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                return $classValue$;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "eta-text"
                                            ],
                                            value: function() {
                                                return _vm_.etaDisplay;
                                            }
                                        }
                                    }, [])
                                ])
                            ])
                        ]);
                    };
                    $app_exports$['entry'] = function($app_exports$) {
                        $app_script$({}, $app_exports$, $app_require$1);
                        $app_exports$.default.template = $app_template$;
                        $app_exports$.default.style = $app_style$;
                    };
                })();
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
