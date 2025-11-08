import Image from "next/image";
import {Typography} from "@mui/material"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function NewsCard({news, index}: { news: any, index: number }) {
    return (<div key={index}
                 className={'gap-[16px] col-span-1 w-fit h-auto mx-auto ' + (index === 0 ? 'md:w-[615.14px] md:h-[534.66px]  md:col-span-2' : ' md:w-[300.07px] md:h-[356px] ')}>

        <Image src={news?.image} alt="News Image" width={100} height={100}
               className={'w-full !h-[199px]  rounded-[6px]  object-cover   ' + (index === 0 ? '  md:!h-[403.97px] ' : '   ')}
        />
        <div
            className={' rotate-0 opacity-100 h-[93px] top-[823.93px] left-[73.98px] ' + (index === 0 ? ' md:w-[545.24px] md:h-[61.85px]  ' : '    ')}>
            <Typography
                className="!font-[Roboto] !font-normal not-italic !text-[24px] !leading-[130%] !tracking-[-0.04em] capitalize">
                {news?.headline}
            </Typography>


            <div className="flex items-center gap-4 w-auto justify-between">
                <a href={news?.url} target="_blank" rel="noopener noreferrer"
                   className="w-[126.99px] h-[34.93px] top-[903.73px] left-[73.98px] flex items-center gap-[4px]">

                    <div className="w-[81px] h-[22px] flex flex-col items-start gap-[7px]">

                        <p className="w-[81px] h-[15px] font-[Roboto] font-normal not-italic text-[15px] leading-[100%] tracking-[0]">
                            Read Article
                        </p>

                        <div className="!w-[81px] h-0 border-white border-1 opacity-100 rotate-0"></div>
                    </div>

                    <div className="w-[20px] h-[20px] flex flex-col justify-end pb-[7px]">

                        <svg className="w-5 h-5 text-white rotate-[45deg]" fill="none" viewBox="0 0 24 24"
                             stroke="currentColor">
                            <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                            <path d="M8 12 L12 8 L16 12 M12 8 L12 16" strokeWidth="2" strokeLinecap="round"
                                  strokeLinejoin="round"/>
                        </svg>
                    </div>
                </a>
                {news?.datetime && (<span className="text-white text-[14px] font-[Roboto] font-normal">
                        {new Date(news?.datetime * 1000).toLocaleString('en-GB', {
                            day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
            </span>)}
            </div>
        </div>
    </div>);
}
