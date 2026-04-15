import React from 'react'
import Card from './components/cards'

const App = () => {
  const jobOpenings = [
    {
      logo: 'https://static.vecteezy.com/system/resources/previews/019/136/322/non_2x/amazon-logo-amazon-icon-free-free-vector.jpg',
      company: 'Amazon',
      datePosted: '5 days ago',
      post: 'Senior UI/UX Designer',
      tag1: 'Part-time',
      tag2: 'Senior Level',
      pay: '$120/hr',
      location: 'Mumbai, India',
      applyText: 'Apply Now',
    },
    {
      logo: 'https://thumbs.dreamstime.com/b/google-logo-vector-format-white-background-illustration-407571050.jpg',
      company: 'Google',
      datePosted: '2 weeks ago',
      post: 'Frontend Engineer',
      tag1: 'Full-time',
      tag2: 'Mid Level',
      pay: '$110/hr',
      location: 'Bengaluru, India',
      applyText: 'Apply Now',
    },
    {
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?_=20210729021049' ,
      company: 'Microsoft',
      datePosted: '10 days ago',
      post: 'Cloud DevOps Engineer',
      tag1: 'Full-time',
      tag2: 'Senior Level',
      pay: '$130/hr',
      location: 'Hyderabad, India',
      applyText: 'Apply Now',
    },
    {
      logo: 'https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80',
      company: 'Meta',
      datePosted: '3 days ago',
      post: 'Product Designer',
      tag1: 'Part-time',
      tag2: 'Junior Level',
      pay: '$95/hr',
      location: 'Pune, India',
      applyText: 'Apply Now',
    },
    {
      logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCvh-j7HsTHJ8ZckknAoiZMx9VcFmsFkv72g&s',
      company: 'Apple',
      datePosted: '4 weeks ago',
      post: 'iOS Engineer',
      tag1: 'Full-time',
      tag2: 'Mid Level',
      pay: '$125/hr',
      location: 'Chennai, India',
      applyText: 'Apply Now',
    },
    {
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/500px-Netflix_icon.svg.png?_=20220806170125',
      company: 'Netflix',
      datePosted: '8 weeks ago',
      post: 'Data Engineer',
      tag1: 'Full-time',
      tag2: 'Senior Level',
      pay: '$140/hr',
      location: 'Gurugram, India',
      applyText: 'Apply Now',
    },
  ]

  
  return (
    <div className="parent">
      {jobOpenings.map((job) => (
        <Card key={`${job.company}-${job.post}`} job={job} />
      ))}
    </div>
  )
}

export default App
