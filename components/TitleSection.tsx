import {Typography} from "@mui/material"

export default function TitleSection() {
    return (<section className="px-[60px] pt-[30px] top-[30px] gap-[10px] font-light tracking-tight uppercase">
            <Typography className="md:!font-[Helvetica_Now_Display] md:!text-[80px] md:!leading-[88%] md:!tracking-[-0.01em] font-normal not-italic
              !font-serif !text-[40px] !leading-[47px] !tracking-[0%]">
                Latest News
            </Typography>
            <div className="flex items-center gap-6">
                <Typography className="md:!font-[Albra] md:!font-light md:!text-[80px] md:!leading-[88%] md:!tracking-[-0.06em] not-italic
                  !font-serif font-normal !text-[40px] !leading-[47px] !tracking-[0%]">
                    From
                </Typography>
                <div className="hidden sm:block w-[193px] h-px bg-white opacity-100"/>
                <Typography className="md:!font-[Helvetica_Now_Display] md:!text-[80px] md:!leading-[88%] md:!tracking-[-0.01em] not-italic
                  !font-serif font-normal !text-[40px] !leading-[47px] !tracking-[0%] w-max">
                    The World<span className="hidden sm:block md:!inline align-super text-xs ml-1">®</span>
                </Typography>

            </div>
            <Typography
                className="block md:hidden !font-serif !font-normal !text-[40px] !leading-[47px] !tracking-[0%] not-italic">
                Of Finance
            </Typography>
        </section>);
}
