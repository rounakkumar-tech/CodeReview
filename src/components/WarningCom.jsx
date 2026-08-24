import * as FaIcons from "react-icons/fa";
import { GoAlert } from "react-icons/go";

const getDisplayText = (value) => {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? trimmed : "";
  }

  if (Array.isArray(value)) {
    for (const entry of value) {
      const text = getDisplayText(entry);
      if (text) return text;
    }
    return "";
  }

  if (value && typeof value === "object") {
    for (const key of ["title", "name", "summary", "issue", "warning", "message", "detail", "details", "description", "reason", "explanation", "text", "content"]) {
      const nested = getDisplayText(value[key]);
      if (nested) return nested;
    }
  }

  return "";
};

const WarningCom = ({ data }) => {
  const title = getDisplayText(data?.title) || getDisplayText(data?.name) || getDisplayText(data?.summary) || getDisplayText(data?.issue) || getDisplayText(data?.warning) || "Warning";
  const description = getDisplayText(data?.description) || getDisplayText(data?.detail) || getDisplayText(data?.details) || getDisplayText(data?.message) || getDisplayText(data?.explanation) || getDisplayText(data?.summary) || getDisplayText(data?.reason) || "No additional details were provided.";
  const issueType = getDisplayText(data?.type) || getDisplayText(data?.category) || getDisplayText(data?.issueType) || getDisplayText(data?.kind) || getDisplayText(data?.warningType) || "Warning";
  const line = getDisplayText(data?.line) || getDisplayText(data?.lineNumber) || getDisplayText(data?.location) || "-";
  const iconName = data?.icon || data?.Icon || data?.iconName || data?.iconKey;
  const Icon = iconName ? FaIcons[iconName] : GoAlert;

  return (
    <div className="warningCom mb-2 flex items-start gap-[10px] p-[15px] rounded-lg bg-[#16181E]">
      <i className="text-[25px] mt-[2px] shrink-0">
        {Icon ? <Icon /> : <GoAlert />}
      </i>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-[5px]">
          <div className="flex-1 min-w-0">
            <h3 className="font-[600] text-[15px] mb-2">{title}</h3>
            <p className="text-[#FFB783] text-[12px] uppercase tracking-wide mt-1">Type: {issueType}</p>
            <p className="text-gray-500 text-[15px] mt-2">{description}</p>
          </div>
          <div className="text-[15px] px-[13px] py-[5px] rounded-lg bg-[#2D2D37] text-gray-400 whitespace-nowrap">
            <p>Line {line}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarningCom;
