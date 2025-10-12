import Slideshow from "@/app/components/Slideshow";
import Themes from "@/app/components/Themes";
import ContentSections from "@/app/components/ContentSections";
import ContactForm from "@/app/components/ContactForm";
import ClientReview from '@/app/components/ClientReview';
import Footer from "@/app/components/Footer";
import Navigation from '@/app/components/Navigation'


export default function GurgaonHome() {
  return (
    <>
      <Slideshow />
      <Themes />
      {/* <ContentSections /> */}
      {/* <ContactForm /> */}
      <ClientReview />
      <Footer />
    </>
  );
}
