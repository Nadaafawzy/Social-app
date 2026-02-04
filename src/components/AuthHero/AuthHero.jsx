import { faBell, faHeart, faImage, faMessage, faStar, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import Avatar from "../../assets/imgs/testimonial-2.jpg"
import signupBg from "../../assets/imgs/signupBg.jpg"

export default function AuthHero({title,description}) {
    const features=[
        {icon:faMessage,
        title:"Real Time chat",
        description:"Instant Messaging",
        colors:'bg-teal-400/20 text-green-300'
    },
{
    icon:faImage,
        title:"Share Media",
        description:"Photos & Videos",
        colors:'bg-blue-400/20 text-white/40'
},
{
    icon:faBell,
        title:"Smart Alerts",
        description:"Stay Updated",
        colors:'bg-pink-400/20 text-pink-100'
},
{
    icon:faUsers,
        title:"Communities",
        description:"Find Your Tribe",
        colors:'bg-teal-400/20 text-green-300'
}]
    const stats=[{icon:faUsers,
        value:"2M+",
        label:"Active Users" ,
        iconcolor:"text-green-300"
    },
    {icon:faHeart,
        value:"10M+",
        label:"Likes Given",
        iconcolor:"text-red-300"
    },
    {icon:faMessage,
        value:"50M+",
        label:"Messages Sent",
        iconcolor:"text-green-300"
    }]
    return <>
    <div className={`signup-hero min-h-screen bg-center text-white bg-cover flex flex-col justify-between p-10`} style={{backgroundImage:`linear-gradient(rgba(20, 71, 230, 0.8),rgba(20, 71, 230, 0.8)),url(${signupBg})`}}>
    <header className="mb-16">
        <h1><Link className="flex items-center gap-3" to={"/"}>
        <span className="size-10 bg-white/40 font-bold text-lg flex justify-center items-center rounded-xl border border-white/30">S</span>
        <span className="font-bold text-2xl">Social Hub</span></Link></h1>
    </header>
    <div className="content space-y-6">
        <div className="title">
            <h2 className="text-5xl font-bold ">{title.normal} <br/><span className="pb-4 bg-linear-to-right from-cyan-300 to-cyan-100 bg-clip-text text-transparent">{title.highlight}</span></h2>
            <p className="max-w-sm">{description}</p>
        </div>
        <section className='feature-section'>
        <h3 className="sr-only">Platform Features</h3>
        <ul className="feature-cards grid lg:grid-cols-2 gap-4 ">
        {features.map((feature, index)=><li key={index} className="flex items-center gap-3 bg-white/20 rounded-xl px-4 py-2 backdrop-blur-sm border border-white/30 hover:scale-105 transition-transform duration-200">
            <div className={`icon size-10 flex justify-center items-center rounded-xl${feature.colors}`}>
                <FontAwesomeIcon icon={feature.icon} />
            </div>
            <div className="card-body">
                <h4>{feature.title}</h4>
                <span>{feature.description}</span>
            </div>
        </li>)}
    </ul>
    </section>
    <section>
        <ul className="flex gap-8 pb-4">{stats.map((stat,i)=><li key={i}>
            <div className="flex gap-2 items-center">
            <FontAwesomeIcon icon={stat.icon} className={stat.iconcolor} />
            <span className="text-2xl font-bold">{stat.value}</span>
            </div>
            <p>{stat.label}</p>
        </li>)}</ul>
    </section>
    </div>
    <figure className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-4 hover:bg-white/30 transition-colors duration-200">
        <div className="rating-average text-amber-300">{[...Array(5)].map((_, i)=><FontAwesomeIcon key={i} icon={faStar} className="hover:scale-102 transition-transform duration-200"/>)}</div>
        <blockquote className="text-lg italic"><p>"Social Hub is the best platform to connect with amazing people!"</p></blockquote>
        <figcaption className="author flex items-center gap-3">
            <img src={Avatar}  className={"size-16 rounded-full"} alt="Testimonial Avatar" />
            <div className="info flex flex-col">
                <cite>Alex john</cite>
                <span className="text-sm text-gray-300">Product Designer</span>
            </div>
        </figcaption>
    </figure>
    </div>
    </>
}
