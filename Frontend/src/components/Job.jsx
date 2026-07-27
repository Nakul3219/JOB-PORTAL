import React from 'react'
import { Button } from './ui/button';
import { Bookmark } from 'lucide-react';
import { Avatar, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';

const Job = ({ job }) => {
  const navigate = useNavigate();
  const jobid = "afdafdjdjfkj";
  const daysagofunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currenttime = new Date();
    return Math.floor((currenttime - createdAt) / (24 * 1000 * 60 * 60));
  }
  return (
    <div className='p-5 rounded-md shadow-xl bg-white border border-gray-20'>
      <div className='flex items-center justify-between'>
        <p className='text-sm text-gray-500'>{daysagofunction(job?.createdAt) == 0 ? "Today" : `${daysagofunction(job?.createdAt)} days ago`}</p>
        <Button variant="outline" className="rounded-full"><Bookmark /></Button>
      </div>
      <div className='flex items-center gap-2 my-2'>
        <Button>
          <Avatar>
            <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2sSeQqjaUTuZ3gRgkKjidpaipF_l6s72lBw&s" />
          </Avatar>

        </Button>
        <div>
          <h1>{job?.company?.name}</h1>
          <p>India</p>
        </div>
      </div>
      <div>
        <h1 className='font-bold text-lg my-2'>{job?.title}</h1>
        <p className='text-sm text-gray-600'>{job?.description}</p>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
        <Badge className={'text-[#F38002] font-bold'} variant="ghost">{job?.jobType}</Badge>
        <Badge className={'text-[#F7209b7] font-bold'} variant="ghost">{job?.salary} LPA</Badge>
      </div>
      <div className='flex items-center gap-4 mt-4'>
        <Button onClick={() => navigate(`/description/${job?._id}`)} variant='outline'>Details</Button>
        <Button className="bg-[#F720B7]">Save for later</Button>
      </div>
    </div>

  )
}

export default Job;
