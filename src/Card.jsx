import { BiCalendar, BiJoystickAlt, BiLogoAdobe, BiLogoAndroid, BiLogoDropbox, BiLogoPlayStore, BiLogoSteam, BiStar } from "react-icons/bi"
import eRate from './assets/E.svg'
import e10Rate from './assets/E10plus.svg'
import tRate from './assets/T.svg'
import mRate from './assets/M.svg'
import aRate from './assets/AO.svg'


const esrbData = {
    1: eRate,
    2: e10Rate,
    3: tRate,
    4: mRate,
    5: aRate
}

const Card = ({ bgImage, release, rating, genre, name, tags, meta, sugg, esrb }) => {
    return (
        <div className="card-wrapper relative">
            <div className="font-condensed group card m-2 overflow-hidden rounded-lg border-2 border-blue-950/30 bg-gray-900 text-gray-300 shadow-[0px_0px_10px_5px] shadow-blue-950/45 transition-transform duration-170 hover:shadow-[0px_0px_7px_5px] hover:shadow-blue-950/65 hover:border-blue-950/70 hover:scale-102 active:scale-104 hover:absolute z-30 min-h-70 md:min-h-75">
                <div style={{ backgroundImage: `url(${bgImage})` }} className="card-hero block w-full h-40 bg-cover bg-top"></div>
                <div className="relative card-handle p-3">
                    <div className="card-details cursor-auto text-gray-300 flex gap-2.5 absolute -top-7 before:bg-gray-900 before:-inset-2 before:absolute before:z-10 before:rounded-full before:shadow-[-2px_3px_5px_1px] before:shadow-gray-900/80 group-hover:opacity-100 sm:gap-3.5 sm:opacity-0 sm:-top-2 sm:group-hover:-top-7 transition-all duration-200">
                        <span className="z-20 flex gap-1 items-center"><BiCalendar size={10} /> <p className="text-[0.54rem]">{release.split('-')[0]}</p></span>
                        <span className="z-20 flex gap-1 items-center"><BiStar size={10} /> <p className="text-[0.54rem]">{rating}</p></span>
                        <span className="z-20 flex gap-1 items-center"><BiJoystickAlt size={10} /> <p className="text-[0.54rem]">{genre}</p></span>
                    </div>
                    <div className="card-texts flex flex-col justify-around min-h-30">
                        <div className="card-texts-upper-wrapper">
                            <div className="platforms flex gap-1.5 mt-1 mb-2"><BiLogoPlayStore /><BiLogoAndroid /><BiLogoSteam /><BiLogoDropbox /></div>
                            <h2 className="title uppercase font-medium hover:underline hover:text-blue-500 underline-offset-6 inline-block active:text-blue-500/70 transition-all cursor-pointer">{name}</h2>
                        </div>
                        <div className="tags my-2 flex flex-wrap gap-2 text-[0.56rem] [&>span:not(:first-child)]:hidden group-hover:*:block! transition-all">
                            {tags.map(tag => (<span className="tag border border-white/65 rounded-sm py-0.5 px-1.5 hover:text-blue-500 hover:border-blue-500 hover:cursor-pointer">{tag}</span>))}
                        </div>
                    </div>
                    <div className="card-list divide-y divide-gray-200/20 *:py-1 my-2 text-xs space-y-1.5 hidden group-hover:block">
                        <div className="card-meta flex justify-between"><p className="text-gray-500 text-[0.6rem]">Metacritic Score</p><p>{meta}</p></div>
                        <div className="card-suggest flex justify-between"><p className="text-gray-500 text-[0.6rem]">Suggestions</p><p>{sugg}</p></div>
                        <div className="card-esrb flex justify-between"><p className="text-gray-500 text-[0.6rem]">ESRB Rating</p><img src={esrbData[esrb]} alt="" className="max-w-5" /></div>
                    </div>
                    <button className="more hidden my-2 rounded-sm cursor-pointer py-1.5 min-w-full border-2 border-white/70 hover:text-blue-500 hover:border-blue-500 group-hover:block transition-all duration-150 active:bg-blue-500 active:text-gray-200">More Details</button>
                </div>
            </div>
        </div>
    )
}

export default Card
