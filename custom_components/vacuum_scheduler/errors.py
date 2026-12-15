class SchedulerError(ValueError):
    """Expected command failure with a stable code for dashboard translations."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code
