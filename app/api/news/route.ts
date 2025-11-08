import {NextResponse} from 'next/server';
import axios from 'axios';

const FINNHUB_API_KEY = 'crals9pr01qhk4bqotb0crals9pr01qhk4bqotbg';

export async function GET() {
    try {
        const response = await axios.get(`https://finnhub.io/api/v1/news?categorssy=general&token=${FINNHUB_API_KEY}`);
        if (typeof response.data !== 'object') {
            return NextResponse.json({
                success: false,
                message: 'Invalid response: Invalid data returned from Finnhub (HTML instead of JSON)',
                data: [],
            });
        }
        return NextResponse.json({success: true, data: response.data,});
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        return NextResponse.json({
            success: false, message: 'Error fetching data.', error: error.message, data: [],
        });
    }
}