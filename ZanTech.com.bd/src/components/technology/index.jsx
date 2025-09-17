import Image from 'next/image';
import Marquee from 'react-fast-marquee';
import Heading from '../heading';

const Technology = () => {

    const stacks = [
        { name: "Node JS", img: "/assets/tech/node.svg" },
        { name: "Amazon Web Services ", img: "/assets/tech/aws.svg" },
        { name: "Flutter", img: "/assets/tech/flatter.svg" },
        { name: "Azure", img: "/assets/tech/azu.svg" },
        { name: "HTML 5", img: "/assets/tech/html.svg" },
        { name: "Figma", img: "/assets/tech/figma.svg" },
      ];
  return (
    <section>
      <Heading
        title='Expertise Across All Technology Stacks'
        description='Custom software is vital for staying competitive. At Zan Vision Labs, we utilize our expertise across diverse technology stacks
to deliver  innovative solutions tailored to your business needs.'
        titleAlign="text-center"
        textAlign="text-center"
      />

      <div className="pb-20 flex flex-col gap-10">
        <Marquee>
          {stacks?.map((item, index) => (
            <div
              key={index}
              className="flex gap-2 md:gap-5 mr-10 md:mr-40 items-center"
            >
              <img  className='h-[60px] w-[60px]'
                
                src={item.img}
                alt={item.name}
              />
              <p className="text-xl font-semibold leading-8">{item.name}</p>
            </div>
          ))}
        </Marquee>

        <Marquee direction="right">
          {stacks?.map((item, index) => (
            <div
              key={index}
              className="flex gap-2 md:gap-5 mr-10 md:mr-40 items-center"
            >
              <img className='h-[60px] w-[60px]'
              
                src={item?.img}
                alt={item?.name}
              />
              <p className="text-xl font-semibold leading-8">{item?.name}</p>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Technology;
