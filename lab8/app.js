import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

let students = [
  {
    id: 1,
    name: "Sunil Kumar",
    email: "sunil@abc.com",
    rollNumber: "CSE101",
  },
  {
    id: 2,
    name: "Prakash Kumar Mishra",
    email: "pkm@abc.com",
    rollNumber: "CSE101",
  },
  {
    id: 3,
    name: "Arnav Yadav",
    email: "ay2026@abc.com",
    rollNumber: "CSE101",
  },
];

const typeDefs = `#graphql
    type Student{
        id:ID!,
        name:String!,
        email:String!,
        rollNumber:String!
    }
    type Query {
    students: [Student!]!
    student(id:ID!):Student
    }
    type Mutation {
        addStudent(name:String!, email:String!,rollNumber:String!):Student!
    }
`;

const resolvers = {
  Query: {
    students: () => students,
    student: (_, args) => {
      return students.find((student) => student.id === args.id);
    },
  },
  Mutation: {
    addStudent: (_, args) => {
      const newStudent = {
        id: String(students.length + 1),
        name: args.name,
        email: args.email,
        rollNumber: args.rollNumber,
      };
      students.push(newStudent);
      return newStudent;
    },
  },
};
const server = new ApolloServer({
  typeDefs,
  resolvers,
});
const { url } = await startStandaloneServer(server, {
  listen: {
    port: 4000,
  },
});
console.log(`GraphQL Server ready at ${url}`);