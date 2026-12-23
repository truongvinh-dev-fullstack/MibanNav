import interconnect from '@system.interconnect'
import file from '@system.file'
import vibrator from '@system.vibrator'

const MAP_FILE_URI = 'internal://files/map_latest.jpg'
const MAX_CHUNKS = 32
const MAX_IMAGE_BYTES = 48 * 1024 // 48 KB hard cap to protect Mi Band 9 RAM
const ASSEMBLY_TIMEOUT_MS = 4000
const VIBRATE_GAP_MS = 260
const MOCK_INTERVAL_MS = 4000

const VALID_ARROWS = [
  'straight',
  'left',
  'right',
  'slight_left',
  'slight_right',
  'u_turn',
  'roundabout',
  'arrive'
]

const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
const BASE64_LUT = new Int16Array(128)
for (let i = 0; i < 128; i++) {
  BASE64_LUT[i] = -1
}
for (let i = 0; i < BASE64_CHARS.length; i++) {
  BASE64_LUT[BASE64_CHARS.charCodeAt(i)] = i
}

// Compact 192x240 dark-mode sample map (3046 bytes) for AIoT-IDE Simulator testing
const MOCK_MAP_BYTE_SIZE = 3046
const MOCK_MAP_BASE64 =
  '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'

const MOCK_STEPS = [
  { arrow: 'right', dist: '150 m', street: 'Xuan Thuy', eta: '13:45', vibrate: 2, mode: 'map', sendMap: true },
  { arrow: 'straight', dist: '220 m', street: 'Cau Giay', eta: '13:46', vibrate: 0, mode: 'map', sendMap: false },
  { arrow: 'slight_left', dist: '80 m', street: 'Nguyen Phong Sac', eta: '13:48', vibrate: 1, mode: 'arrow', sendMap: false },
  { arrow: 'roundabout', dist: '40 m', street: 'Tran Thai Tong', eta: '13:49', vibrate: 2, mode: 'map', sendMap: true },
  { arrow: 'u_turn', dist: '30 m', street: 'Duy Tan', eta: '13:51', vibrate: 2, mode: 'arrow', sendMap: false },
  { arrow: 'arrive', dist: '0 m', street: 'FPT Tower - Dich Vong', eta: '13:52', vibrate: 3, mode: 'map', sendMap: true }
]

/**
 * Pure-JS Base64 decoder (safe on Xiaomi Vela QuickJS / JerryScript without atob).
 * Returns Uint8Array or null if invalid or larger than MAX_IMAGE_BYTES.
 */
function base64ToUint8Array(input) {
  if (typeof input !== 'string' || input.length === 0) {
    return null
  }
  // Strip optional data URI prefix (e.g. "data:image/jpeg;base64,")
  const commaIdx = input.indexOf(',')
  const raw = commaIdx >= 0 ? input.slice(commaIdx + 1) : input

  // Collect valid Base64 char codes, ignoring whitespace
  let cleanLen = 0
  let padding = 0
  const maxCleanLen = Math.ceil(MAX_IMAGE_BYTES / 3) * 4 + 4
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i)
    if (code === 10 || code === 13 || code === 32 || code === 9) {
      continue
    }
    if (code === 61) {
      padding++
      cleanLen++
    } else if (code < 128 && BASE64_LUT[code] >= 0) {
      cleanLen++
    } else {
      // Invalid character in Base64 stream
      return null
    }
    if (cleanLen > maxCleanLen) {
      console.warn('[BandReceiver] Image payload exceeds max byte cap')
      return null
    }
  }

  if (cleanLen < 4 || cleanLen % 4 !== 0 || padding > 2) {
    return null
  }

  const byteLen = (cleanLen / 4) * 3 - padding
  if (byteLen <= 0 || byteLen > MAX_IMAGE_BYTES) {
    return null
  }

  const out = new Uint8Array(byteLen)
  let outIdx = 0
  let buf = 0
  let bits = 0

  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i)
    if (code === 10 || code === 13 || code === 32 || code === 9 || code === 61) {
      continue
    }
    buf = (buf << 6) | BASE64_LUT[code]
    bits += 6
    if (bits >= 8) {
      bits -= 8
      if (outIdx < byteLen) {
        out[outIdx++] = (buf >> bits) & 0xff
      }
    }
  }

  return out
}

/**
 * Validate JPEG (FF D8) or PNG (89 50 4E 47) magic bytes so corrupted data
 * never gets passed to the <image> decoder.
 */
function hasValidImageHeader(bytes) {
  if (!bytes || bytes.length < 8) {
    return false
  }
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8
  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  return isJpeg || isPng
}

function normalizeArrow(arrow) {
  if (typeof arrow !== 'string') {
    return 'straight'
  }
  const key = arrow.toLowerCase().trim()
  return VALID_ARROWS.indexOf(key) >= 0 ? key : 'straight'
}

class BandReceiver {
  constructor() {
    this.conn = null
    this.onNavUpdate = null
    this.onMapUpdated = null
    this.onConnectionChange = null
    this.onMockStateChange = null

    // Single-frame chunk assembly buffer (never accumulates old frames)
    this.currentFrameId = null
    this.expectedTotal = 0
    this.expectedSize = 0
    this.chunks = null
    this.receivedCount = 0
    this.assemblyTimer = null

    // Single-slot file writer lock
    this.isWriting = false
    this.pendingBytes = null

    // Vibration timers
    this.vibrateTimers = []

    // Mock simulator state
    this.mockTimer = null
    this.mockStepIndex = 0
    this.isMockRunning = false
    this.isUsingMockOnly = false
  }

  start(options = {}) {
    this.onNavUpdate = typeof options.onNavUpdate === 'function' ? options.onNavUpdate : null
    this.onMapUpdated = typeof options.onMapUpdated === 'function' ? options.onMapUpdated : null
    this.onConnectionChange =
      typeof options.onConnectionChange === 'function' ? options.onConnectionChange : null
    this.onMockStateChange =
      typeof options.onMockStateChange === 'function' ? options.onMockStateChange : null

    this.isUsingMockOnly = Boolean(options.useMock)

    if (this.isUsingMockOnly) {
      this.startMockDemo()
      return
    }

    this._initInterconnect()
  }

  stop() {
    this.stopMockDemo(false)
    this._clearAssembly()
    this._clearVibrationTimers()
    this.pendingBytes = null
    this.isWriting = false

    if (this.conn) {
      try {
        this.conn.onopen = null
        this.conn.onmessage = null
        this.conn.onclose = null
        this.conn.onerror = null
      } catch (e) {
        console.warn('[BandReceiver] Failed to unbind interconnect callbacks')
      }
      this.conn = null
    }

    this.cleanupTempFile()
  }

  _initInterconnect() {
    if (!interconnect || typeof interconnect.instance !== 'function') {
      console.warn('[BandReceiver] @system.interconnect unavailable in this runtime')
      this._emitConnection(false)
      return
    }

    try {
      const conn = interconnect.instance()
      this.conn = conn

      if (typeof conn.getReadyState === 'function') {
        conn.getReadyState({
          success: (res) => {
            const connected = Boolean(res && res.status === 1)
            this._emitConnection(connected)
          },
          fail: (err, code) => {
            console.warn(`[BandReceiver] getReadyState failed: ${code}`)
            this._emitConnection(false)
          }
        })
      }

      conn.onopen = () => {
        console.info('[BandReceiver] Interconnect opened')
        this._emitConnection(true)
      }

      conn.onclose = (res) => {
        const code = res && res.code !== undefined ? res.code : ''
        console.info(`[BandReceiver] Interconnect closed: ${code}`)
        this._clearAssembly()
        this._emitConnection(false)
      }

      conn.onerror = (err) => {
        console.warn('[BandReceiver] Interconnect error', err)
        this._clearAssembly()
        this._emitConnection(false)
      }

      conn.onmessage = (res) => {
        this._emitConnection(true)
        this._handleIncoming(res && res.data !== undefined ? res.data : res)
      }
    } catch (e) {
      console.warn('[BandReceiver] Interconnect init failed', e)
      this._emitConnection(false)
    }
  }

  _emitConnection(connected) {
    if (this.onConnectionChange) {
      this.onConnectionChange(Boolean(connected))
    }
  }

  _handleIncoming(rawData) {
    if (rawData === null || rawData === undefined) {
      return
    }

    let pkt = null
    if (typeof rawData === 'string') {
      try {
        pkt = JSON.parse(rawData)
      } catch (e) {
        console.warn('[BandReceiver] Dropped malformed JSON packet')
        return
      }
    } else if (typeof rawData === 'object') {
      pkt = rawData
    } else {
      return
    }

    if (!pkt || typeof pkt.type !== 'string') {
      return
    }

    if (pkt.type === 'nav') {
      this._handleNavPacket(pkt)
    } else if (pkt.type === 'map_img') {
      this._handleMapChunk(pkt)
    } else {
      console.warn(`[BandReceiver] Ignored unknown packet type: ${pkt.type}`)
    }
  }

  _handleNavPacket(pkt) {
    const navData = {
      arrow: normalizeArrow(pkt.arrow),
      dist: typeof pkt.dist === 'string' && pkt.dist.trim() ? pkt.dist.trim() : '--',
      street: typeof pkt.street === 'string' ? pkt.street.trim() : '',
      eta: typeof pkt.eta === 'string' ? pkt.eta.trim() : '',
      mode: pkt.mode === 'arrow' ? 'arrow' : 'map',
      vibrate: Number(pkt.vibrate) || 0
    }

    if (this.onNavUpdate) {
      this.onNavUpdate(navData)
    }

    if (navData.vibrate > 0) {
      this.triggerVibration(navData.vibrate)
    }
  }

  _handleMapChunk(pkt) {
    const seq = Number(pkt.seq)
    const total = Number(pkt.total)
    const frameId = pkt.id !== undefined && pkt.id !== null ? String(pkt.id) : 'default'
    // Primary field from BandNavIOS is `payload`; keep `data` as fallback
    const chunkData = typeof pkt.payload === 'string' ? pkt.payload : pkt.data

    let size = 0
    if (pkt.size !== undefined && pkt.size !== null) {
      size = Number(pkt.size)
      if (!Number.isFinite(size) || size <= 0 || size > MAX_IMAGE_BYTES) {
        console.warn('[BandReceiver] Dropped map_img chunk with invalid size')
        return
      }
    }

    if (
      !Number.isInteger(total) ||
      total < 1 ||
      total > MAX_CHUNKS ||
      !Number.isInteger(seq) ||
      seq < 0 ||
      seq >= total ||
      typeof chunkData !== 'string' ||
      chunkData.length === 0
    ) {
      console.warn('[BandReceiver] Dropped invalid map_img chunk')
      return
    }

    // Start fresh buffer when receiving seq 0 or switching to a new frame
    const isNewFrame =
      !this.chunks ||
      seq === 0 ||
      this.currentFrameId !== frameId ||
      this.expectedTotal !== total

    if (isNewFrame) {
      this._clearAssembly()
      this.currentFrameId = frameId
      this.expectedTotal = total
      this.expectedSize = size
      this.chunks = new Array(total)
      this.receivedCount = 0
    } else if (size > 0 && this.expectedSize === 0) {
      this.expectedSize = size
    }

    // Reset stale-frame timeout on each valid chunk
    this._resetAssemblyTimer()

    // Ignore duplicate chunk within the same frame
    if (this.chunks[seq] !== undefined) {
      return
    }

    this.chunks[seq] = chunkData
    this.receivedCount++

    if (this.receivedCount === this.expectedTotal) {
      const expectedSize = this.expectedSize
      let joined = ''
      try {
        joined = this.chunks.join('')
      } catch (e) {
        console.warn('[BandReceiver] Chunk join failed')
        this._clearAssembly()
        return
      }

      // Immediately drop chunk references so GC can reclaim memory
      this._clearAssembly()

      const bytes = base64ToUint8Array(joined)
      joined = ''

      if (!bytes || !hasValidImageHeader(bytes)) {
        console.warn('[BandReceiver] Dropped corrupted or unsupported image payload')
        return
      }

      if (expectedSize > 0 && bytes.length !== expectedSize) {
        console.warn(
          `[BandReceiver] Image byte size mismatch (expected ${expectedSize}, got ${bytes.length})`
        )
      }

      this._writeMapFile(bytes)
    }
  }

  _resetAssemblyTimer() {
    if (this.assemblyTimer !== null) {
      clearTimeout(this.assemblyTimer)
      this.assemblyTimer = null
    }
    this.assemblyTimer = setTimeout(() => {
      console.warn('[BandReceiver] Discarded incomplete map_img frame (timeout)')
      this._clearAssembly()
    }, ASSEMBLY_TIMEOUT_MS)
  }

  _clearAssembly() {
    if (this.assemblyTimer !== null) {
      clearTimeout(this.assemblyTimer)
      this.assemblyTimer = null
    }
    this.currentFrameId = null
    this.expectedTotal = 0
    this.expectedSize = 0
    this.chunks = null
    this.receivedCount = 0
  }

  _writeMapFile(bytes) {
    if (!file || typeof file.writeArrayBuffer !== 'function') {
      console.warn('[BandReceiver] @system.file unavailable')
      return
    }

    if (this.isWriting) {
      // Keep only the latest frame while a write is in progress
      this.pendingBytes = bytes
      return
    }

    this.isWriting = true
    file.writeArrayBuffer({
      uri: MAP_FILE_URI,
      buffer: bytes,
      position: 0,
      append: false,
      success: () => {
        this.isWriting = false
        const cacheBustedUri = `${MAP_FILE_URI}?t=${Date.now()}`
        if (this.onMapUpdated) {
          this.onMapUpdated(cacheBustedUri)
        }
        this._flushPendingWrite()
      },
      fail: (err, code) => {
        this.isWriting = false
        console.warn(`[BandReceiver] writeArrayBuffer failed: ${code}`, err)
        this._flushPendingWrite()
      }
    })
  }

  _flushPendingWrite() {
    if (this.pendingBytes) {
      const next = this.pendingBytes
      this.pendingBytes = null
      this._writeMapFile(next)
    }
  }

  cleanupTempFile() {
    if (!file || typeof file.delete !== 'function') {
      return
    }
    try {
      file.delete({
        uri: MAP_FILE_URI,
        success: () => {
          console.info('[BandReceiver] Cleaned up temp map file')
        },
        fail: () => {
          // Ignore error if file does not exist
        }
      })
    } catch (e) {
      // Safe ignore
    }
  }

  triggerVibration(count) {
    const pulses = Math.max(0, Math.min(3, Math.round(Number(count) || 0)))
    if (pulses === 0) {
      return
    }
    if (!vibrator || typeof vibrator.vibrate !== 'function') {
      return
    }

    this._clearVibrationTimers()
    for (let i = 0; i < pulses; i++) {
      const timer = setTimeout(() => {
        try {
          vibrator.vibrate({ mode: 'short' })
        } catch (e) {
          console.warn('[BandReceiver] vibrator.vibrate failed')
        }
      }, i * VIBRATE_GAP_MS)
      this.vibrateTimers.push(timer)
    }
  }

  _clearVibrationTimers() {
    for (let i = 0; i < this.vibrateTimers.length; i++) {
      clearTimeout(this.vibrateTimers[i])
    }
    this.vibrateTimers = []
  }

  // --- Built-in Simulator Mock Feeder ---

  toggleMockDemo() {
    if (this.isMockRunning) {
      this.stopMockDemo(true)
    } else {
      this.startMockDemo()
    }
    return this.isMockRunning
  }

  startMockDemo() {
    this.stopMockDemo(false)
    this.isMockRunning = true
    this.mockStepIndex = 0
    if (this.onMockStateChange) {
      this.onMockStateChange(true)
    }
    this._emitConnection(true)

    // Immediately feed first step so UI renders right away in simulator
    this._runMockStep()
    this.mockTimer = setInterval(() => {
      this._runMockStep()
    }, MOCK_INTERVAL_MS)
  }

  stopMockDemo(restoreConnectionState = true) {
    if (this.mockTimer !== null) {
      clearInterval(this.mockTimer)
      this.mockTimer = null
    }
    const wasRunning = this.isMockRunning
    this.isMockRunning = false
    if (this.onMockStateChange && wasRunning) {
      this.onMockStateChange(false)
    }
    if (restoreConnectionState && !this.conn) {
      this._emitConnection(false)
    }
  }

  _runMockStep() {
    const step = MOCK_STEPS[this.mockStepIndex % MOCK_STEPS.length]
    const frameId = `mock_${this.mockStepIndex}`
    this.mockStepIndex++

    // Exercise the real JSON nav parser & vibration handler
    this._handleIncoming(
      JSON.stringify({
        type: 'nav',
        arrow: step.arrow,
        dist: step.dist,
        street: step.street,
        eta: step.eta,
        vibrate: step.vibrate,
        mode: step.mode
      })
    )

    // Exercise the real 4-chunk reassembly -> Base64 decode -> @system.file pipeline
    if (step.sendMap) {
      const total = 4
      const chunkSize = Math.ceil(MOCK_MAP_BASE64.length / total)
      for (let seq = 0; seq < total; seq++) {
        const part = MOCK_MAP_BASE64.slice(seq * chunkSize, (seq + 1) * chunkSize)
        this._handleIncoming(
          JSON.stringify({
            type: 'map_img',
            id: frameId,
            seq: seq,
            total: total,
            size: MOCK_MAP_BYTE_SIZE,
            payload: part
          })
        )
      }
    }
  }
}

export default new BandReceiver()
