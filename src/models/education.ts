import Experience from './experience'

export default interface Education extends Experience {
    degree: string
    school: string
    programGPA?: string
    overallGPA: string
    summary: string[]
}
