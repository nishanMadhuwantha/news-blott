import {Box, Paper, Skeleton} from "@mui/material";

export default function NewsSkeletonCard() {
    return (<div className={'gap-[16px] col-span-1 w-fit h-auto mx-auto md:w-[300.07px] md:h-[356px] '}>
            <Paper elevation={3}
                   className="p-4 rounded-2xl bg-[#1e1e1e]/90 shadow-md flex flex-col gap-3 border  border-gray-600"
            >
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={180}
                    sx={{bgcolor: "grey.800"}}
                />
                <Skeleton variant="text" width="80%" height={28} sx={{bgcolor: "grey.700"}}/>
                <Skeleton variant="text" width="95%" height={20} sx={{bgcolor: "grey.700"}}/>
                <Skeleton variant="text" width="90%" height={20} sx={{bgcolor: "grey.700"}}/>
                <Box className="flex gap-4 mt-2">
                    <Skeleton variant="circular" width={32} height={32} sx={{bgcolor: "grey.700"}}/>
                    <Skeleton variant="text" width="40%" height={20} sx={{bgcolor: "grey.700"}}/>
                </Box>
            </Paper>
        </div>);
}
