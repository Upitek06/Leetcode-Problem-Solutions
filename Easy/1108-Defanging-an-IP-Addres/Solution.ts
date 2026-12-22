function defangIPaddr(address: string): string {
    let res = "";
    for (let i = 0; i < address.length; i++){
        if (address[i] == "."){
            res += "[.]";
        } else {
            res += address[i];
        }
    }
    return res;
};