<template>
  <q-page>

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
      <q-expansion-item
        v-for="classItem in store.classes"
        :key="classItem.id"
        :name="classItem.id"
        :default-opened="classItem.id === store.classes[0].id"
        :toggle-label="classItem.name"
        group="classes"
        icon="class"
        :label="classItem.name"
        header-class="text-primary"
        expand-separator
      >
        <q-card>    
          <q-list>
            <div v-for="(student, i) in store.getStudentsByClassId(classItem.id)" :key="student.id">
              <q-item>
                <q-item-section avatar class="gt-sm">
                  <q-icon name="school" color="black" size="24px" />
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
              <q-separator
                v-if="i !== store.getStudentsByClassId(classItem.id).length - 1"  
                spaced />
            </div>
          </q-list>
        </q-card>
      </q-expansion-item>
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
  store.updateStudent( {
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
