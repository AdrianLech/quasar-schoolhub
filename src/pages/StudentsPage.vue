<template>
  <q-page class="q-pt-md">

    <q-btn label="Add a Student" color="primary" icon="person_add"  class="q-mb-md q-ml-sm" @click="addStudentPrompt = true" />
    <q-dialog v-model="addStudentPrompt" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <q-icon name="school" size="2em" class="q-mr-md" />
          <span class="text-h6">Add New Student</span>
        </q-card-section>

        <q-card-section>
          <q-input v-model="newStudent.name" label="Name" />
          <q-input v-model="newStudent.class" label="Class" />
        </q-card-section>

        <q-card-actions>
          <q-btn flat label="Cancel" @click="addStudentPrompt = false" />
          <q-btn flat label="Add" color="primary" @click="addStudent" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="editStudentPrompt" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <q-icon name="school" size="2em" class="q-mr-md" />
          <span class="text-h6">Edit a Student</span>
        </q-card-section>

        <q-card-section>
          <q-input v-model="editStudentData.name" label="Name" />
          <q-input v-model="editStudentData.class" label="Class" />
        </q-card-section>

        <q-card-actions>
          <q-btn flat label="Cancel" @click="editStudentPrompt = false" />
          <q-btn flat label="Save" color="primary" @click="saveEditedStudent" />
        </q-card-actions>
      </q-card>
    </q-dialog>
    
    <q-list>
      <q-item-label header>Students</q-item-label>

      <div v-for="student in students" :key="student.id">
        <q-item>
          <q-item-section avatar top>
            <q-icon name="school" color="black" size="34px" />
          </q-item-section>
          
          <q-item-section top class="col-2 gt-sm">
            <q-item-label class="q-mt-sm">{{student.name}}</q-item-label>
          </q-item-section>
          
          <q-item-section top>
            <q-item-label class="q-mt-sm text-weight-medium">
              {{student.class.toUpperCase()}}
            </q-item-label>
          </q-item-section>
          
          <q-item-section top side>
            <div class="text-grey-8 q-gutter-xs">
              <q-btn class="gt-xs" size="12px" flat dense round icon="delete" @click="deleteStudent(student)">
                <q-tooltip class="bg-primary">Delete</q-tooltip>
              </q-btn>  
              <q-btn size="12px" flat dense round icon="more_vert" @click="editStudent(student)">
                <q-tooltip class="bg-primary">Edit</q-tooltip>
              </q-btn>
            </div>
          </q-item-section>
        </q-item>
        <q-separator spaced />
      </div>
    </q-list>
  </q-page>
</template>

<script setup>
import {ref} from 'vue'

const students = ref([
  { id: 1, name: 'John Doe', class: '1A' },
  { id: 2, name: 'Jane Smith', class: '3B' },
  { id: 3, name: 'Alice Johnson', class: '2C' },
  { id: 4, name: 'Bob Brown', class: '1D' },
  { id: 5, name: 'Charlie White', class: '1A' },
  { id: 6, name: 'Diana Green', class: '1B' },
  { id: 7, name: 'Ethan Black', class: '2C' },
  { id: 8, name: 'Fiona Blue', class: '3D' },
])

// Function to delete a student
const deleteStudent = (student) => {
  const index = students.value.findIndex(s => s.id === student.id);
  if (index > -1) {
    students.value.splice(index, 1);
  }
}

// Functionality to add a new student
const addStudentPrompt = ref(false);
const newStudent = ref({
  name: '',
  class: ''
});
const addStudent = () => {
  if (newStudent.value.name && newStudent.value.class) {
    const newId = students.value.length ? Math.max(...students.value.map(s => s.id)) + 1 : 1;
    students.value.push({ id: newId, ...newStudent.value });
    newStudent.value.name = '';
    newStudent.value.class = '';
    addStudentPrompt.value = false;
  }
}

// Functionality to edit a student
const editStudentPrompt = ref(false);
const editStudentData = ref({});
const editStudent = (student) => {
  editStudentData.value = { ...student };
  editStudentPrompt.value = true;
}
const saveEditedStudent = () => {
  const index = students.value.findIndex(s => s.id === editStudentData.value.id);
  if (index > -1) {
    students.value[index] = { ...editStudentData.value };
    editStudentPrompt.value = false;
  }
}
</script>
