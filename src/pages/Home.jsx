import Hero from '../components/Hero'
import Welcome from '../components/Welcome';
import Test from '../components/Test';
import Services from '../components/Services';
import Content1 from '../components/Content1';
import Doctors from '../components/Doctors';
import Content2 from '../components/Content2';
import Articles from '../components/Articles';
import Faqs from '../components/Faqs';
import Grid from '../components/Grid'
import Consultation from '../components/Consultation';
import Banner from '../components/Banner';
import Chatbot from '../components/Chatbot';


export default function Home() {
    return (
        <>
            <Hero />
            <Services />
            <Test />
            <Grid />
            <Content1 />
            <Doctors />
            <Content2 />
            <Articles />
            <Consultation />
            <Faqs />
            <Banner />
            <Chatbot />
        </>
    );
}