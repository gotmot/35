"use strict";

const profileForm = document.getElementById('profileForm');
const avatarInput = document.getElementById('avatarInput');
const fullNameInput = document.getElementById('fullNameInput');
const descriptionInput = document.getElementById('descriptionInput');
const profileAvatar = document.getElementById('profileAvatar');
const profileName = document.getElementById('profileName');
const profileDescription = document.getElementById('profileDescription');

const MIN_LENGTH = 3;
const MAX_LENGTH =

function validateProfileData(fullName, description, avatar) {
    const trimmedFullName = fullName.trim();
    const trimmedDescription = description.trim();

    // 1. Проверка на пустоту
    if (!trimmedFullName) {
        alert('Поле "ФИО" не должно быть пустым.');
        return false;
    }

    if (!trimmedDescription) {
        alert('Поле "Описание" не должно быть пустым.');
        return false;
    }

    // 2. Проверка на минимальную длину (не менее 3 символов)
    if (trimmedFullName.length < MIN_LENGTH) {
        alert(`ФИО должно содержать не менее \${MIN_LENGTH} символов.`);
        return false;
    }

    if (trimmedDescription.length < MIN_LENGTH) {
        alert(`Описание должно содержать не менее \${MIN_LENGTH} символов.`);
        return false;
    }

    // 3. Проверка на максимальную длину (опционально, но полезно)
    if (trimmedFullName.length > MAX_LENGTH) {
        alert(`ФИО слишком длинное (максимум \${MAX_LENGTH} символов).`);
        return false;
    }

    if (trimmedDescription.length > MAX_LENGTH) {
        alert(`Описание слишком длинное (максимум \${MAX_LENGTH} символов).`);
        return false;
    }

    // 4. Проверка типа файла (если выбран)
    if (avatar && !avatar.type.startsWith('image/')) {
        alert('Пожалуйста, загрузите только изображение (jpg, png, webp и т.д.).');
        return false;
    }

    return true;
}

// Проверка наличия всех элементов на странице перед запуском логики
if (!profileForm || !fullNameInput || !descriptionInput || !profileAvatar || !profileName || !profileDescription) {
    console.error('Некоторые элементы формы не найдены на странице. Проверьте ID в HTML.');
} else {
    profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const fullName = fullNameInput.value;
        const description = descriptionInput.value;
        const avatar = avatarInput.files ? avatarInput.files : null;

        // Вызываем валидацию. Если она вернет false, функция прервется на alert внутри validateProfileData
        if (!validateProfileData(fullName, description, avatar)) {
            return;
        }

        const formData = new FormData();
        formData.append('fullName', fullName.trim());
        formData.append('description', description.trim());
        
        if (avatar) {
            formData.append('avatar', avatar);
        }

        try {
            const response = await fetch('/api/update-profile', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`Ошибка сервера: \${response.status}`);
            }

            const data = await response.json();

            // Обновляем интерфейс
            profileName.textContent = data.fullName;
            profileDescription.textContent = data.description;
            
            // Если сервер вернул avatarUrl, ставим его, иначе дефолтную картинку
            if (data.avatarUrl) {
                profileAvatar.src = data.avatarUrl;
            } else {
                profileAvatar.src = '/images/default-avatar.png';
            }
            
            alert('Профиль успешно обновлен!');
        } catch (error) {
            console.error(error);
            alert('Произошла ошибка при обновлении профиля. Попробуйте позже.');
        }
    });
}
