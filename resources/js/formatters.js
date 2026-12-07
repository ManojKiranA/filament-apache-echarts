// Named formatters. PHP cannot send functions, so an option carries `{ __formatter: 'name', ...options }`
// (see the Formatter class) and the function is made here. Only the names below exist: nothing from the server is
// ever evaluated as code.
const toNumber = (input) => {
    const value = input !== null && typeof input === 'object' && !Array.isArray(input) ? input.value : input
    const last = Array.isArray(value) ? value[value.length - 1] : value

    return Number(last)
}

export const formatters = {
    number: ({ decimals = 0, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        })

        return (input) => format.format(toNumber(input))
    },

    percent: ({ decimals = 0, ratio = false, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        })

        // ratio: 0.25 is 25%; otherwise 25 is 25%.
        return (input) => `${format.format(ratio ? toNumber(input) * 100 : toNumber(input))}%`
    },

    currency: ({ currency, decimals = 2, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            style: 'currency',
            currency,
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        })

        return (input) => format.format(toNumber(input))
    },

    compact: ({ decimals = 1, locale }) => {
        const format = new Intl.NumberFormat(locale ?? undefined, {
            notation: 'compact',
            maximumFractionDigits: decimals,
        })

        return (input) => format.format(toNumber(input))
    },

    bytes: ({ decimals = 1 }) => {
        const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']

        return (input) => {
            let value = toNumber(input)
            let unit = 0

            while (Math.abs(value) >= 1024 && unit < units.length - 1) {
                value /= 1024
                unit++
            }

            return `${value.toFixed(unit === 0 ? 0 : decimals)} ${units[unit]}`
        }
    },

    date: ({ dateStyle = 'medium', timeStyle = null, timeZone = null, locale }) => {
        const format = new Intl.DateTimeFormat(locale ?? undefined, {
            dateStyle,
            ...(timeStyle ? { timeStyle } : {}),
            ...(timeZone ? { timeZone } : {}),
        })

        return (input) => {
            const value = input !== null && typeof input === 'object' && !Array.isArray(input) ? input.value : input
            const raw = Array.isArray(value) ? value[0] : value
            const date = new Date(typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : raw)

            return Number.isNaN(date.getTime()) ? String(raw) : format.format(date)
        }
    },
}

// Replace every `{ __formatter: 'name', ... }` in an option by the function it names.
export const resolveFormatters = (node) => {
    if (Array.isArray(node)) {
        return node.map(resolveFormatters)
    }

    if (node === null || typeof node !== 'object') {
        return node
    }

    if (typeof node.__formatter === 'string') {
        const { __formatter: name, ...options } = node

        if (!Object.prototype.hasOwnProperty.call(formatters, name)) {
            console.warn(`[filament-apache-echarts] Unknown formatter "${name}".`)

            return undefined
        }

        return formatters[name](options)
    }

    return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, resolveFormatters(value)]))
}
