import Job from './job'
import Skill from './skill'
import Section from './section'
import Social from './social'
import Education from './education'
import Service from './service'
import Contact from './contact'
import FunFacts from './funFacts'

export default interface Portfolio {
    meta: {
        title: string
        description: string
        icon: string
        showRepoLink: boolean
    }
    menu: {
        home: string
        experience: string
        resume: string
        contact: string
        funFacts: string
    }
    intro: {
        headline: string
        typed: string[]
    }
    resume: {
        headline: string
        summary: string[]
        jobsHeadline: string
        jobs: Job[]
        skillsHeadline: string
        skills: Skill[]
        eduHeadline: string
        edu: Education[]
        serviceHeadline: string
        service: Service[]
    }
    sections: Section[]
    funFacts: FunFacts
    contact: Contact
    footer: {
        social: Social[]
        footerMessage: string
        background: string
    }
}
