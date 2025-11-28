export default class Bhaskara {
    public calcular(a: number, b: number, c: number): number[] {
        const delta = b ** 2 - 4 * a * c

        if (delta < 0) return []

        return [
            (-b + Math.sqrt(delta)) / (2 * a),
            (-b - Math.sqrt(delta)) / (2 * a)
        ]
    }
}
