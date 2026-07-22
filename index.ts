interface ProfileData {
  fullName: string;
  description: string;
  avatar?: File;
}

interface ProfileResponse {
  fullName: string;
  description: string;
  avatarUrl: string;
}

const rofileForm = document.getElementById('profileForm') as HTMLFormElement;
const vatarInput = document.getElementById('avatarInput') as HTMLInputElement;
const ullNameInput = document.getElementById('fullNameInput') as HTMLInputElement;
const escriptionInput = document.getElementById('descriptionInput') as HTMLTextAreaElement;

const rofileAvatar = document.getElementById('profileAvatar') as HTMLImageElement;
const rofileName = document.getElementById('profileName') as HTMLElement;
const rofileDescription = document.getElementById('profileDescription') as HTMLElement;

function alidateProfileData(
  fullName: string,
  description: string,
  avatar: File | null
): boolean {
  if (!fullName.trim()) return false;
  if (!description.trim()) return false;
  if (avatar && !avatar.type.startsWith('image/')) return false;
  return true;
}

rofileForm.addEventListener('submit', async (e: Event) => {
  e.preventDefault();

  const fullName = ullNameInput.value.trim();
  const description = escriptionInput.value.trim();
  const avatar = vatarInput.files ? vatarInput.files[0] : null;

  if (!validateProfileData(fullName, description, avatar)) {
    alert('Проверьте корректность данных: ФИО и описание не должны быть пустыми, аватар — изображение.');
    return;
  }

  const formData = new FormData();
  formData.append('fullName', fullName);
  formData.append('description', description);
  if (avatar) {
    formData.append('avatar', avatar);
  }

  try {
    const response = await fetch('/api/update-profile', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    const data = await response.json() as ProfileResponse;

    rofileName.textContent = data.fullName;
    rofileDescription.textContent = data.description;
    if (data.avatarUrl) {
      rofileAvatar.src = data.avatarUrl;
    }
  } catch (error) {
    console.error(error);
    alert('Произошла ошибка при обновлении профиля.');
  }
});
