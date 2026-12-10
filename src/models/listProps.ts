import Skill from './skill'
import Job from './job'
import Education from './education'
import Service from './service'

export default interface ListProps {
    headline: string;
    list: (Job | Skill | Education | Service)[];
    tag: string;
  }