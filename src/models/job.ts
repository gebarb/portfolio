import Experience from './experience'

export default interface Job extends Experience {
    title: string
    company: string
    promotions?: number
}
