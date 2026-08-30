const getJsonObjectString = (text) => {
    const cleaned = text
        .replace(/^\s*```(?:json)?\s*/i, "")
        .replace(/\s*```\s*$/i, "")
        .trim()

    const firstBrace = cleaned.indexOf('{')
    if (firstBrace === -1) return null

    let depth = 0
    let inString = false
    let escaped = false

    for (let i = firstBrace; i < cleaned.length; i++) {
        const char = cleaned[i]

        if (inString) {
            if (escaped) {
                escaped = false
                continue
            }
            if (char === '\\') {
                escaped = true
                continue
            }
            if (char === '"') {
                inString = false
            }
            continue
        }

        if (char === '"') {
            inString = true
            continue
        }

        if (char === '{' || char === '[' || char === '(') {
            depth++
            continue
        }

        if (char === '}' || char === ']' || char === ')') {
            depth--
            if (depth === 0) {
                return cleaned.slice(firstBrace, i + 1)
            }
        }
    }

    return null
}

const decodeEscapedJsonString = (value) =>
    value
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\t/g, '\t')
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\')
        .trim()

const extractJson = async (text) => {
    if (!text) {
        return null
    }

    const jsonString = getJsonObjectString(text)
    if (!jsonString) {
        return null
    }

    try {
        const parsed = JSON.parse(jsonString)
        if (parsed && typeof parsed === 'object') {
            return parsed
        }
    } catch {
        // fall through to regex fallback below
    }

    const messageMatch = jsonString.match(/"message"\s*:\s*"((?:\\.|[^"\\])*)"/s)
    const codeStart = jsonString.search(/"code"\s*:/)
    if (codeStart === -1) return null

    const valueStart = jsonString.indexOf(':', codeStart) + 1
    let code = jsonString.slice(valueStart).trim()

    if (code.startsWith('"')) {
        code = code.slice(1)
    }
    if (code.endsWith('"')) {
        code = code.slice(0, -1)
    }
    if (code.endsWith('}')) {
        code = code.slice(0, -1).trim()
    }

    return {
        message: messageMatch ? decodeEscapedJsonString(messageMatch[1]) : "Website generated",
        code: decodeEscapedJsonString(code)
    }
}
export default extractJson