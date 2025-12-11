interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'A Search Engine',
    description: `What if you could look up any information in the world? Webpages, images, videos
    and more. Google has many features to help you find exactly what you're looking
    for.`,
    imgSrc: '/static/images/google.png',
    href: 'https://www.google.com',
  },
  {
    title: '中科天目智能法律系统',
    description: `我的第一个实习项目，主要参与了其中ai法律助手的开发以及知识库的搭建`,
    imgSrc: '/static/images/中科天目.png',
    href: 'http://www.zktmai.com:9093',
  },
]

export default projectsData
