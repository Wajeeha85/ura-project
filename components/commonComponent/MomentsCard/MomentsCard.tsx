import React from "react";

const MomentsCard = (props: any) => {
  return (
    <div className="text-center">
      <img src={props?.imageSrc} />
      <p className="text-[#747577] text-[24px] leading-[28px] font-[600] mt-[22px]">
        {props?.name}
      </p>
    </div>
  );
};

export default MomentsCard;
