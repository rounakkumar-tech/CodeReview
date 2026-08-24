
const SecurityAudit = ({ data }) => {
  return (
    <div className='security_audit_comp p-[15px] rounded-lg bg-[#12121B] w-full'>
      <p className='text-gray-400 text-[13px]'>{data.name}</p>
      <h3 className='text-[20px] font-[700]'>{data.Value}</h3>
      {data.description ? (
        <p className='text-gray-500 text-[13px] mt-2'>{data.description}</p>
      ) : null}
    </div>
  )
}

export default SecurityAudit
