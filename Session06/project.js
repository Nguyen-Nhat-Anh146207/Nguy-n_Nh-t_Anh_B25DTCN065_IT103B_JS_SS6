
let check = false;
let countLogin = 0;

while (countLogin < 3) {
    let account = prompt("Nhập tên đăng nhập:");
    let password = prompt("Nhập mật khẩu:");

    if (account === "admin" && password === "12345") {
        check = true;
        alert("Đăng nhập thành công!");
        break;
    } else {
        countLogin++;
        let remain = 3 - countLogin;

        if (account !== "admin" && password === "12345") {
            alert(`Sai tài khoản! Bạn còn ${remain} lần thử`);
        } else if (account === "admin" && password !== "12345") {
            alert(`Sai mật khẩu! Bạn còn ${remain} lần thử`);
        } else {
            alert(`Sai tài khoản và mật khẩu! Bạn còn ${remain} lần thử`);
        }
    }
}

if (!check) {
    alert("Tài khoản bị khóa do nhập sai quá 3 lần!");
} else {
    let libraries = ["Toán", "Văn", "Anh"];

    let choose;

    do {
        choose = Number(prompt(
            "--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---\n" +
            "1. Nhập thêm lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ sách\n" +
            "6. Nhập kho từ nguồn khác\n" +
            "7. Thoát chương trình\n" +
            "Vui lòng chọn (1-7):"
        ));

        switch (choose) {
            case 1: {
                let input = prompt("Nhập danh sách sách (VD: Sử, Địa, Lý):");
                if (!input) break;

                let newInput = input.split(",");
                let count = 0;

                for (let book of newInput) {
                    let cleanBook = book.trim();
                    if (cleanBook !== "") {
                        libraries.push(cleanBook);
                        count++;
                    }
                }

                alert(`Đã thêm ${count} cuốn sách vào kho`);
                break;
            }
            case 2:
                console.log("===== DANH SÁCH SÁCH =====");
                for (let i = 0; i < libraries.length; i++) {
                    console.log(`${i + 1}. ${libraries[i]}`);
                }
                break;
            case 3: {
                let search = prompt("Nhập tên sách cần tìm:");
                if (!search) break;

                let searchLower = search.toLowerCase();

                let index = libraries.findIndex( book => book.toLowerCase() === searchLower);

                if (index !== -1) {
                    alert(`Tìm thấy tại vị trí ${index + 1}`);
                } else {
                    alert("Không tìm thấy");
                }
                break;
            }

            case 4: {
                let oldName = prompt("Nhập tên sách cũ:");
                let newName = prompt("Nhập tên sách mới:");

                if (!oldName || !newName) break;
                let index = libraries.findIndex( book => book.toLowerCase() === oldName.toLowerCase());

                if (index !== -1) {
                    libraries[index] = newName;
                    alert("Cập nhật thành công!");
                } else {
                    alert("Sách không tồn tại!");
                }
                break;
            }
            case 5:
                libraries.reverse();
                console.log("===== KỆ SÁCH SAU KHI ĐẢO =====");
                for (let i in libraries) {
                    console.log(`${Number(i) + 1}. ${libraries[i]}`);
                }
                break;

            case 6: {
                let otherBranch = ["Sử", "Địa", "Lý"];
                libraries = libraries.concat(otherBranch);
                alert("Đã gộp kho sách thành công");
                break;
            }
            case 7:
                alert("Hẹn gặp lại!");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (choose !== 7);
}
