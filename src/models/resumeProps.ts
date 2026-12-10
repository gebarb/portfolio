import Skill from './skill'
import Job from './job'
import Education from './education'
import Service from './service'

export default interface resumeProps {
    skillsHeadline: string;
    skills: Skill[];
    jobsHeadline: string;
    jobs: Job[];
    eduHeadline: string;
    edu: Education[];
    serviceHeadline: string;
    service: Service[];
}