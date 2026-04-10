import React from 'react';
import HeroBanner from '../../assets/HeroBanner.png';

const Banner = () => {
    return (
        <section className="banner-container max-w-7xl mx-auto mt-3 lg:mt-12">
            <div className="hero bg-base-200 min-h-screen rounded-2xl py-10 lg:px-25 lg:py-15">
                <div className="hero-content flex-col lg:flex-row-reverse gap-10 lg:gap-50">
                    <img
                    src={HeroBanner}
                    className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-4xl font-bold mb-12 lg:text-[56px] leading-10 lg:leading-21">Books to freshen up <br/> your bookshelf</h1>
                        <button className="btn bg-[#23BE0A] text-white text-[18px] font-normal">View The List</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;