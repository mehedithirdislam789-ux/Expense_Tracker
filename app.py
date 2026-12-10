import os
import sys
import webview


def get_resource_path(relative_path):
    if hasattr(sys, "_MEIPASS"):
        return os.path.join(sys._MEIPASS, relative_path)
    return os.path.join(os.path.abspath("."), relative_path)


if __name__ == "__main__":
    html_path = get_resource_path("index.html")
    webview.create_window(
        "LedgerVault - Business Expense Tracker",
        html_path,
        width=1000,
        height=700,
    )
    webview.start()