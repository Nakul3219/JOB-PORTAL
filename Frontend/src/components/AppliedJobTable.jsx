import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { APPLICATION_API_ENDPOINT } from '@/utils/constant'

const AppliedJobTable = () => {
    const [applications, setApplications] = useState([]);
    useEffect(() => {
        const fetchallApplicantions = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_ENDPOINT}/get`, { withCredentials: true });
                if (res.data.success) {
                    setApplications(res.data.application);
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchallApplicantions();
    }, [])
    return (
        <div>
            <Table>
                <TableCaption>List of your applied Jobs</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Job Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {
                        applications.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center">
                                    You haven't applied to any jobs yet
                                </TableCell>
                            </TableRow>
                        ) : (
                            applications.map((application) => {
                                return (
                                    <TableRow key={application._id}>
                                        <TableCell>{new Date(application.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell>{application?.job?.title}</TableCell>
                                        <TableCell>{application?.job?.company?.name}</TableCell>
                                        <TableCell className="text-right"><Badge>{application?.status}</Badge></TableCell>
                                    </TableRow>
                                );
                            })
                        )
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable