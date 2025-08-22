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
          <q-select
            v-model="newStudent.class"
            :options="store.getClassNames"
            label="Class"
            emit-value
            map-options
          />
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
          <q-select
            v-model="editStudentData.class"
            :options="store.getClassNames"
            label="Class"
            emit-value
            map-options
          />
        </q-card-section>

        <q-card-actions>
          <q-btn flat label="Cancel" @click="editStudentPrompt = false" />
          <q-btn flat label="Save" color="primary" @click="saveEditedStudent" />
        </q-card-actions>
      </q-card>
    </q-dialog>
    
    <q-list>
      <q-item-label header>Students</q-item-label>

      <div v-for="student in store.students" :key="student.id">
        <q-item>
          <q-item-section avatar top class="gt-sm">
            <q-icon name="school" color="black" size="34px" />
          </q-item-section>
          
          <q-item-section top class="col-xs-5 col-sm-3">
            <q-item-label class="q-mt-sm">{{student.name}}</q-item-label>
          </q-item-section>
          
          <q-item-section top>
            <q-item-label class="q-mt-sm text-weight-medium">
              {{student.class}}
            </q-item-label>
          </q-item-section>
          
          <q-item-section top side>
            <div class="text-grey-8 q-gutter-xs">
              <q-btn size="12px" flat dense round icon="delete" @click="deleteStudent(student)">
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
import { useSchoolStore } from 'stores/school'

const store = useSchoolStore()

// Function to delete a student
const deleteStudent = (student) => {
  store.deleteStudent(student.id);
  console.log(`Deleted student: ${student.name} from class ${student.class}`);
}

// Functionality to add a new student
const addStudentPrompt = ref(false);
const newStudent = ref({
  name: '',
  class: '',
  classId: null
});
const addStudent = () => {
  if (!newStudent.value.name || !newStudent.value.class) {
    return;
  }
  const existingIds = store.students.map(s => s.id);
  const newId = existingIds.length ? Math.max(...existingIds) + 1 : 1;
  const classId = store.getClassIdByName(newStudent.value.class);
  store.addStudent({ 
    id: newId, 
    classId,
    ...newStudent.value,
  });
  console.log(`Added student: ${newStudent.value.name} to class ${newStudent.value.class}`);
  newStudent.value = { name: '', class: '', classId: null }; // Reset the form
  addStudentPrompt.value = false;
}

// Functionality to edit a student
const editStudentPrompt = ref(false);
const editStudentData = ref({});
const editStudent = (student) => {
  editStudentData.value = { ...student };
  editStudentPrompt.value = true;
}
const saveEditedStudent = () => {
  if (!editStudentData.value.name || !editStudentData.value.class) {
    console.error('Name and class are required to save the student, aborting.');
    return;
  }
  const newClass = editStudentData.value.class.toUpperCase();
  const newClassId = store.getClassIdByName(newClass);
  if (newClassId === null) {
    console.error('Class not found');
    return;
  }
  store.updateStudent({
    id: editStudentData.value.id,
    name: editStudentData.value.name,
    class: newClass,
    classId: newClassId
  });
  console.log(`Updated student: ${editStudentData.value.name} to class ${newClass}`);
  editStudentPrompt.value = false;
  editStudentData.value = {}; // Reset the form
}
</script>
