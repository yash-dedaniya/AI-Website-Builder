const extractJson = async (text) => {
    if (!text) {
        return null
    }

    const cleaned = text
        .replace(/^\s*```(?:json)?\s*/i, "")
        .replace(/\s*```\s*$/i, "")
        .trim()

    const firstBrace = cleaned.indexOf('{')
    const closeBrace = cleaned.lastIndexOf('}')
    if (firstBrace === -1 || closeBrace <= firstBrace) return null

    const jsonString = cleaned.slice(firstBrace, closeBrace + 1)

    try {
        return JSON.parse(jsonString)
    } catch {
        const messageMatch = jsonString.match(/"message"\s*:\s*"((?:\\.|[^"\\])*)"/s)
        const codeStart = jsonString.search(/"code"\s*:/)
        if (codeStart === -1) return null

        const valueStart = jsonString.indexOf(':', codeStart) + 1
        let code = jsonString.slice(valueStart).trim()
        if (code.endsWith('}')) code = code.slice(0, -1).trim()
        if (code.startsWith('"')) code = code.slice(1)
        if (code.endsWith('"')) code = code.slice(0, -1)

        return {
            message: messageMatch ? messageMatch[1].replace(/\\"/g, '"') : "Website generated",
            code: code.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\').trim()
        }
    }
}
export default extractJson