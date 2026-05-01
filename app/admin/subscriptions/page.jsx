'use client'
import SubsTableItem from '@/Components/SubsTableItem'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const page = () => {
   const [emails, setEmails] = useState([]);

   const fetchEmails = async () => {
    const response = await axios.get('/api/email',);
    setEmails(response.data.emails);
   }

   const deleteEmail = async(mongoId) => {
      const response = await axios.delete('/api/email',{
        params:{
            id:mongoId
        }
      });

      if(response.data.success) {
        toast.success(response.data.msg);
        fetchEmails();
      } else {
        toast.error("Error")
      }
   }

   useEffect(() => {
    fetchEmails();
   },[]);

   return (
  <div className="flex-1 pt-8 px-6 sm:pt-14 sm:px-12 bg-gray-50 min-h-screen">

    {/* Page Title */}
    <h1 className="text-3xl font-bold text-gray-800 mb-6">
      📩 Email Subscriptions
    </h1>

    {/* Table Card */}
    <div className="bg-white rounded-xl shadow-md border overflow-hidden">

      {/* Header Section */}
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="font-semibold text-gray-700">
          All Subscribers ({emails.length})
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-600">

          {/* Table Head */}
          <thead className="text-xs uppercase bg-gray-100 text-gray-700">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">
              
                Email
              </th>

              <th className="hidden sm:block px-6 py-4 text-left font-semibold">
                Date
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y">

            {emails.map((item) => (
              <SubsTableItem
                key={item._id}
                mongoId={item._id}
                email={item.email}
                date={item.date}
                deleteEmail={deleteEmail}
              />
            ))}

          </tbody>
        </table>
      </div>
    </div>
  </div>
);

}

export default page
