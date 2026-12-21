import {
  getById as getByIdRepository,
  getAll as getAllRepository,
  newCourse as newCourseRepository,
  deleteCourse as deleteCourseRepository,
  updateName as updateNameRepository,
} from "./repository";

// export const getById = async (id: number) => {
//   const result = await getByIdRepository(id);

//   return result;
// };
export const getById = async (id: number) => getByIdRepository(id);

export const getAll = async () => getAllRepository();

export const newCourse = async (name: string) => newCourseRepository(name);

export const deleteCourse = async (id: number) => deleteCourseRepository(id);

export const updateName = async (name: string, id: number) =>
  updateNameRepository(name, id);
