class Solution:
    def defangIPaddr(self, address: str) -> str:
        change = ""
        for i in range(len(address)):
            if address[i] == ".":
                change += "[.]"

            else:
                change += address[i]

        return change