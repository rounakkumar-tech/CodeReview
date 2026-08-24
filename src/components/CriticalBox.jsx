import * as FaIcons from 'react-icons/fa'

const getDisplayText = (value) => {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed ? trimmed : '';
  }

  if (Array.isArray(value)) {
    for (const entry of value) {
      const text = getDisplayText(entry);
      if (text) return text;
    }
    return '';
  }

  if (value && typeof value === 'object') {
    for (const key of ['title', 'name', 'summary', 'issue', 'error', 'message', 'detail', 'details', 'description', 'reason', 'explanation', 'text', 'content']) {
      const nested = getDisplayText(value[key]);
      if (nested) return nested;
    }
  }

  return '';
};

const CriticalBox = ({ data }) => {
  const title = getDisplayText(data?.title) || getDisplayText(data?.name) || getDisplayText(data?.summary) || getDisplayText(data?.issue) || getDisplayText(data?.error) || 'Critical Issue';
  const description = getDisplayText(data?.description) || getDisplayText(data?.detail) || getDisplayText(data?.details) || getDisplayText(data?.message) || getDisplayText(data?.explanation) || getDisplayText(data?.summary) || getDisplayText(data?.reason) || 'No additional details were provided.';
  const issueType = getDisplayText(data?.type) || getDisplayText(data?.category) || getDisplayText(data?.issueType) || getDisplayText(data?.kind) || getDisplayText(data?.errorType) || 'Critical issue';

  const iconName = data?.icon || data?.Icon || data?.iconName || data?.iconKey;
  const Icon = iconName ? FaIcons[iconName] : null;

  return (
    <div className='CriticalBox mb-2 flex items-start gap-[10px] p-[20px] rounded-lg bg-[#16181E]'>
      <i className='text-[25px] text-[#FFB4AB] shrink-0'>{Icon && <Icon />}</i>
      <div className='flex-1 min-w-0'>
        <h3 className='font-[600] text-[20px] text-[#FFB4AB]'>{title}</h3>
        <p className='text-[#FFB4AB] text-[12px] uppercase tracking-wide mt-1'>Type: {issueType}</p>
        <p className='text-gray-500 text-[14px] mt-2'>{description}</p>
      </div>
    </div>
  )
}

export default CriticalBox
