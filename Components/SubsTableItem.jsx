import React from 'react'

const SubsTableItem = ({email, mongoId,deleteEmail, date}) => {
    const emailDate = new Date(date);
  return (
   <tr className="hover:bg-gray-50 transition">

  {/* Email */}
  <td className="px-6 py-4 font-medium text-gray-700">
    {email}
  </td>

  {/* Date */}
  <td className="hidden sm:block px-6 py-4 text-gray-500">
    {new Date(date).toDateString()}
  </td>

  {/* Delete Button */}
  <td className="px-6 py-4 text-center">
    <button
      onClick={() => deleteEmail(mongoId)}
      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition text-xs"
    >
      Delete
    </button>
  </td>

</tr>

  )
}

export default SubsTableItem
