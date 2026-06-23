import argparse
import logging
import threading
import time

class BackendController:
    def __init__(self):
        self._running = False
        self._thread = None

    def _worker(self):
        while self._running:
            logging.info("backend heartbeat")
            time.sleep(1)

    def start(self):
        if self._running:
            return
        self._running = True
        self._thread = threading.Thread(target=self._worker, daemon=True)
        self._thread.start()
        logging.info("backend started")

    def stop(self):
        if not self._running:
            return
        self._running = False
        if self._thread is not None:
            self._thread.join(timeout=2)
        logging.info("backend stopped")

    def status(self):
        return "running" if self._running else "stopped"


def main():
    parser = argparse.ArgumentParser(description="Control backend operations")
    parser.add_argument("command", choices=["start", "stop", "status"], help="backend command")
    args = parser.parse_args()

    controller = BackendController()

    if args.command == "start":
        controller.start()
        try:
            while controller._running:
                time.sleep(0.5)
        except KeyboardInterrupt:
            controller.stop()
    elif args.command == "stop":
        controller.stop()
    elif args.command == "status":
        print(controller.status())


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    main()
