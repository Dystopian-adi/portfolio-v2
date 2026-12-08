import Layout from '@/components/layout';
import { FC } from 'react';
import { Button } from '@/components/ui/button'

const ResumePage: FC = () => {
  return (
    <Layout>
      <div className="bg-primary min-h-screen flex flex-col justify-center items-center text-white">
        <div className="relative w-full h-screen">
          <Button
            asChild
            className="absolute right-4 top-4 z-10 bg-accent text-primary hover:bg-highlight"
          >
            <a href="/pdf/aditya_resume.pdf" download>
              Download resume (PDF)
            </a>
          </Button>
          <iframe
            src="/pdf/aditya_resume.pdf"
            className="w-full h-full"
            title="Aditya Bhatt's resume"
          />
        </div>
      </div>
    </Layout>
  );
};

export default ResumePage;
