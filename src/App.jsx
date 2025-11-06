import Card from "./components/Card";
const designers = [
  {
    name: "Wade Wilson",
    role: "UI/UX Designer",
    company: "Visuals Madness",
    skills: ["UI Design", "Figma", "Prototyping"],
    bio: "Wade is a passionate designer with over five years of experience crafting beautiful, user-centered interfaces.",
    salary: "$45/hr",
    pic: "https://plus.unsplash.com/premium_photo-1740473796650-1aa512e71b83?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNoYXJhY3RlcnMlMjBwcm9maWxlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Emily Carter",
    role: "Mobile Designer",
    company: "Epic Coders",
    skills: ["Android", "iOS", "Adobe XD"],
    bio: "Emily specializes in designing mobile-first experiences that combine aesthetics with performance.",
    salary: "$50/hr",
    pic: "https://plus.unsplash.com/premium_photo-1738822251828-2307c272d036?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Liam Brooks",
    role: "Photographer",
    company: "Freelancer",
    skills: ["Photography", "Lightroom", "Photoshop"],
    bio: "Liam is a freelance photographer known for his creative compositions and attention to lighting.",
    salary: "$38/hr",
    pic: "https://plus.unsplash.com/premium_photo-1738449261730-2bc6a8ab40b5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Sophia Nguyen",
    role: "Interactive Designer",
    company: "Apple Inc.",
    skills: ["After Effects", "Motion UI", "Figma"],
    bio: "Sophia blends motion and design to create immersive interfaces that feel alive.",
    salary: "$60/hr",
    pic: "https://plus.unsplash.com/premium_photo-1740097670023-338a3d290b4a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Ethan Miller",
    role: "UI Designer",
    company: "BluePixel Studio",
    skills: ["Sketch", "UI", "Branding"],
    bio: "Ethan focuses on clean, functional designs that help users navigate effortlessly. His passion lies in crafting minimal yet powerful layouts that improve conversion and retention.",
    salary: "$42/hr",
    pic: "https://plus.unsplash.com/premium_photo-1738449258732-ddf16816036a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Ava Thompson",
    role: "UX Researcher",
    company: "Freelancer",
    skills: [" Research", "Wireframing", " Testing"],
    bio: "Ava brings human insight into every product decision. She enjoys conducting deep user interviews and usability tests to ensure every design solution truly fits user needs.",
    salary: "$55/hr",
    pic: "https://plus.unsplash.com/premium_photo-1739088004528-bdaafb2f5f25?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hhcmFjdGVycyUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Noah Martinez",
    role: "Front-End Designer",
    company: "Creative Cloudworks",
    skills: ["HTML", "CSS", "JavaScript"],
    bio: "Noah bridges the gap between design and development, ensuring pixel-perfect implementation.",
    salary: "$48/hr",
    pic: "https://plus.unsplash.com/premium_photo-1739212976961-ff87739e2a47?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNoYXJhY3RlcnMlMjBwcm9maWxlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Isabella Perez",
    role: "Visual Designer",
    company: "DreamFrame Labs",
    skills: ["Photoshop", "Illustrator", "Brand Identity"],
    bio: "Isabella has a keen eye for detail and storytelling. She specializes in brand identity and visual communication, creating impactful designs that speak to audiences instantly.",
    salary: "$47/hr",
    pic: "https://plus.unsplash.com/premium_photo-1740097670001-28363fa53ee3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "James Foster",
    role: "Product Designer",
    company: "NextVision",
    skills: ["Figma", "Prototyping", "Design Systems"],
    bio: "James creates intuitive products by balancing user needs and business goals. His design process focuses on iteration, collaboration, and building scalable design systems.",
    salary: "$58/hr",
    pic: "https://plus.unsplash.com/premium_photo-1738614647398-25bd0bfba344?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
  },
  {
    name: "Mia Anderson",
    role: "Creative Director",
    company: "Epic Coders",
    skills: ["Leadership", "Art Direction", "UI/UX"],
    bio: "Mia leads cross-functional teams to deliver award-winning digital projects. She combines strategy, creativity, and design leadership to help brands stand out in competitive markets.",
    salary: "$70/hr",
    pic: "https://plus.unsplash.com/premium_photo-1738590729343-fb884bac3b58?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
  },
];

function App() {
  return (
    <>
      <div className="parent min-h-screen  w-full bg-zinc-100 p-10 flex gap-10 justify-start flex-wrap items-stretch ">
        {designers.map((designer, id) => (
          <div key={id}>
            <Card {...designer} />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
