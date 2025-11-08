import {Typography} from "@mui/material"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export default function ErrorMessage({message}: { message: string }) {
    return (<div
            className="bg-red-300 text-white animate-bounce justify-center my-10 text-center flex items-center mx-10 h-auto gap-2 p-4  border border-red-500 rounded-lg">
            <ErrorOutlineIcon className="text-red-500"/>
            <Typography variant="body2" className="!text-red-700">
                {message || "Failed to load data. Please try again later."}
            </Typography>
        </div>);
}
