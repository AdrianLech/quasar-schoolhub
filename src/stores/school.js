import { defineStore, acceptHMRUpdate } from 'pinia'

export const useSchoolStore = defineStore('school', {
  state: () => ({
    // Sample data for classes
    classes: [{
      id: 1,
      name: '1A',
      teacher: 'John Doe',
    },
    {
      id: 2,
      name: '1B',
      teacher: 'Jane Smith',
    },{
      id: 3,
      name: '1C',
      teacher: 'Alice Johnson',
    },
    {
      id: 4,
      name: '2A',
      teacher: 'Bob Brown',
    },
    {
      id: 5,
      name: '2B',
      teacher: 'Charlie White',
    },  
    {
      id: 6,
      name: '2C',
      teacher: 'Diana Green',
    },
    {
      id: 7,
      name: '3A',
      teacher: 'Ethan Blue',
    },
    {
      id: 8,
      name: '3B',
      teacher: 'Fiona Yellow',
    },
    {
      id: 9,
      name: '3C',
      teacher: 'George Purple',
    }],
    // Sample data for students
    students: [
      { id: 1, name: 'John Doeasd', class: '1A', classId: 1 },
      { id: 2, name: 'Jane Smith', class: '3B', classId: 8 },
      { id: 3, name: 'Alice Johnson', class: '2C', classId: 6 },
      { id: 4, name: 'Bob Brown', class: '1C', classId: 3 },
      { id: 5, name: 'Charlie White', class: '1A', classId: 1 },
      { id: 6, name: 'Diana Green', class: '1B', classId: 2 },
      { id: 7, name: 'Ethan Black', class: '2C', classId: 6 },
      { id: 8, name: 'Fiona Blue', class: '3C', classId: 9 },
      { id: 9, name: 'George Yellow', class: '2A', classId: 4 },
      { id: 10, name: 'Hannah Purple', class: '3B', classId: 8 },
      { id: 11, name: 'Ian Orange', class: '1A', classId: 1 },
      { id: 12, name: 'Jack Red', class: '2B', classId: 5 },
      { id: 13, name: 'Kathy Pink', class: '3A', classId: 7 },
      { id: 14, name: 'Liam Gray', class: '1C', classId: 3 },
      { id: 15, name: 'Mia Cyan', class: '2B', classId: 5 },
      { id: 16, name: 'Noah Magenta', class: '3C', classId: 9 },
      { id: 17, name: 'Olivia Brown', class: '1B', classId: 2 },
      { id: 18, name: 'Paul Indigo', class: '2A', classId: 4 },
      { id: 19, name: 'Quinn Violet', class: '3A', classId: 7 },
      { id: 20, name: 'Rita Silver', class: '1C', classId: 3 }
      ]
    }),

  getters: {
    getClassById: (state) => (id) => state.classes.find(classItem => classItem.id === id),
    getClassIdByName: (state) => (name) => {
      const classItem = state.classes.find(classItem => classItem.name === name)
      return classItem?.id ?? null;
    },
    getClassNames: (state) => state.classes.map(classItem => classItem.name),
    getStudentById: (state) => (id) => state.students.find(student => student.id === id),
    getStudentCount: (state) => state.students.length,
    getClassCount: (state) => state.classes.length,
    getStudentsByClassId: (state) => (classId) => state.students.filter(student => student.classId === classId),
  },

  actions: {
    addStudent(newStudent) {
      this.students.push(newStudent)
    },
    deleteStudent(studentId) {
      const index = this.students.findIndex(student => student.id === studentId)
      if (index > -1) {
        this.students.splice(index, 1)
      }
    },
    updateStudent(updatedStudent) {
      const student = this.getStudentById(updatedStudent.id)
      if (student) {
        student.name = updatedStudent.name
        student.class = updatedStudent.class
        student.classId = updatedStudent.classId
      }
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSchoolStore, import.meta.hot))
}
