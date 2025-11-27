const skills: string[] = ['Bash', 'Counter', 'Healing'];

interface Character {
  name: string;
  hp: number;
  skills: string[];
  hometown?: string;
}

const link:Character = {
  name: 'Link',
  hp: 100,
  skills: skills,
  //hometown: 'Windfall Isle',
};

link.hometown = 'Windfall Isle';

console.table(link);

export {};