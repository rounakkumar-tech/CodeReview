
const progressbar = ({name, score}) => {
  const barColor = score < 50 ? '#EF4444' : score < 75 ? '#EAB308' : '#22C55E';

  return (
    <div
      className='p-[15px] rounded-[16px] progressbar w-full border border-[var(--border-color)] bg-[#10101A] shadow-[0_0_0_1px_rgba(255,255,255,0.04)]'
      style={{ borderLeft: `5px solid ${barColor}` }}
    >
      <div className='flex items-center justify-between'>
        <p className='text-gray-400 text-[15px] font-[700]'>{name}</p>
        <p className='text-gray-400 text-[13px] font-[700]'>{score}/100</p>
      </div>
      <div className="progress">
        <div className="bg w-full h-[8px] rounded-full bg-[#1F1F2E] mt-2 relative">
          <div
            style={{ width: score + '%' }}
            className={`absolute left-0 top-0 score h-[8px] rounded-full ${score < 50 ? 'bg-red-500' : score < 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default progressbar
