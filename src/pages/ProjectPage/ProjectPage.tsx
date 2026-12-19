import { useParams } from 'react-router-dom'

export const ProjectPage = () => {
  const { slug } = useParams()

  return <div>Project: {slug}</div>
}