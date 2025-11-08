"use client";

import Image from "next/image";
import {useEffect, useState} from "react";
import {Typography} from "@mui/material";
import ErrorMessage from "../components/ErrorMessage";
import NewsCard from "../components/NewsCard";
import NewsSkeletonCard from "../components/NewsSkeletonCard";


export default function Home() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        function fetchData() {
            try {
                fetch('/api/news')
                    .then(res => res.json())
                    .then(result => {
                        if (!result.success) {
                            console.warn(result.message);
                            setErrorMsg(result.message);
                            setLoading(false);
                            return;
                        }
                        setNews(result?.data);
                        setLoading(false);
                    });
            } catch (e) {
                console.error(e);
                if (e instanceof Error) {
                    setErrorMsg(e.message);
                } else {
                    setErrorMsg('Something went wrong');
                }
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return (<main className="contents bg-black text-white md:w-[1366px] mx-auto w-fit">
        <header className="flex flex-col items-center py-8 space-y-4">
            <Image src="/logo.jpeg" alt="Blott Logo" width={200} height={48.2} className=""/>
        </header>
        <section className="px-[60px] pt-[30px] top-[30px] gap-[10px] font-light tracking-tight uppercase">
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
        </section>

        {errorMsg && <ErrorMessage message={errorMsg}/>}

        <section className="md:!justify-between md:w-[1246px] md:!grid md:grid-cols-4 mx-[60px] w-fit gap-6 py-10 grid grid-cols-1">
            {loading ? (([1, 2, 3, 4]).map((item) => <NewsSkeletonCard
                key={item}/>)) : (news.map((item, index) => (
                <NewsCard key={index} news={item} index={index}/>
            )))}
        </section>
    </main>);
}
